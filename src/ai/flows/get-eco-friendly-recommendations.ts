'use server';
/**
 * @fileOverview This file defines a Genkit flow for searching for products.
 *
 * It uses SerpAPI to find real-time product listings and then uses an LLM
 * to evaluate them and provide eco-friendly scores and details.
 *
 * @fileOverview A Genkit flow to search for products.
 *
 * - getEcoFriendlyRecommendations - A function that takes a product description and returns matching products.
 * - GetEcoFriendlyRecommendationsInput - The input type for the getEcoFriendlyRecommendations function.
 * - GetEcoFriendlyRecommendationsOutput - The return type for the getEcoFriendlyRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getJson } from 'serpapi';

const GetEcoFriendlyRecommendationsInputSchema = z.object({
  productDescription: z
    .string()
    .describe('A detailed description of the product to search for.'),
});
export type GetEcoFriendlyRecommendationsInput = z.infer<
  typeof GetEcoFriendlyRecommendationsInputSchema
>;

const GetEcoFriendlyRecommendationsOutputSchema = z.array(
  z.object({
    image: z.string().describe("URL of the product's image."),
    name: z.string().describe('Name of the product.'),
    ecoScore: z
      .number()
      .describe('Estimated Eco Score of the product (0-100).'),
    reason: z
      .string()
      .describe('A brief, factual description of the product.'),
    priceComparisons: z
      .array(
        z.object({
          platform: z
            .string()
            .describe('Name of the shopping platform (e.g., Amazon, Walmart).'),
          price: z
            .string()
            .describe('Price of the product on the platform (e.g., "₹1,999").'),
          link: z
            .string()
            .optional()
            .describe('Direct link to the product on the platform.'),
        })
      )
      .describe(
        'A list of price comparisons from one major online shopping platform.'
      ),
  })
);
export type GetEcoFriendlyRecommendationsOutput = z.infer<
  typeof GetEcoFriendlyRecommendationsOutputSchema
>;

async function searchShopping(query: string) {
  if (!process.env.SERPAPI_API_KEY) {
    console.error('SERPAPI_API_KEY is not set.');
    return [];
  }
  try {
    const response = await getJson({
      engine: 'google_shopping',
      q: query,
      api_key: process.env.SERPAPI_API_KEY,
      num: '20', // Ask for more results
      gl: 'in',
      currency: 'INR',
    });

    if (!response.shopping_results) {
      return [];
    }

    return response.shopping_results
      .slice(0, 10) // Take the top 10
      .map((item: any) => {
        let price = item.price || '';
        if (price && !price.includes('₹')) {
          price = `₹${price.trim()}`;
        }
        return {
          title: item.title,
          price: price,
          link: item.link || item.product_link,
          thumbnail: item.thumbnail,
          source: item.source,
        };
      })
      .filter(
        (item: any) => item.title && item.price && item.thumbnail && item.source
      );
  } catch (e) {
    console.error('SerpAPI search failed:', e);
    return [];
  }
}

export async function getEcoFriendlyRecommendations(
  input: GetEcoFriendlyRecommendationsInput
): Promise<GetEcoFriendlyRecommendationsOutput> {
  return getEcoFriendlyRecommendationsFlow(input);
}

// Define a new schema for the prompt's input, which now includes the pre-fetched search results.
const EcoPromptInputSchema = z.object({
  productDescription: z.string(),
  shoppingResults: z.string(), // This will be a JSON string of the search results.
});

const prompt = ai.definePrompt({
  name: 'ecoFriendlyRecommendationsPrompt',
  input: { schema: EcoPromptInputSchema },
  output: { schema: GetEcoFriendlyRecommendationsOutputSchema },
  // No tools needed. The AI's job is just data transformation.
  prompt: `You are an expert product evaluator. Based on the user's search for "{{productDescription}}" and the provided JSON data of shopping results, your task is to reformat this data into the required output format. The prices are in Indian Rupees (INR).

  For each product in the shopping results, you must:
  1.  Use the product's 'title' as the 'name'.
  2.  Use the product's 'thumbnail' URL as the 'image'. Do NOT search for a new image.
  3.  Provide an estimated 'ecoScore' (a number from 0 to 100) based on the product title.
  4.  Write a brief, one-sentence 'reason' explaining the potential eco-friendliness of the product.
  5.  Create a 'priceComparisons' array with a single entry containing the 'source' as the 'platform'. Use the 'price' from the shopping result. It is CRITICAL that you preserve the Indian Rupee symbol '₹' in the price string exactly as it is provided.

  If the shopping results data is empty, return an empty array.

  Here are the shopping results:
  {{{shoppingResults}}}
`,
});

const getEcoFriendlyRecommendationsFlow = ai.defineFlow(
  {
    name: 'getEcoFriendlyRecommendationsFlow',
    inputSchema: GetEcoFriendlyRecommendationsInputSchema,
    outputSchema: GetEcoFriendlyRecommendationsOutputSchema,
  },
  async (input) => {
    // Step 1: Fetch the shopping results first.
    const shoppingResults = await searchShopping(
      `eco-friendly ${input.productDescription}`
    );

    if (shoppingResults.length === 0) {
      return []; // If no results, stop here.
    }

    try {
      // Step 2: Try to pass the fetched data to the LLM for evaluation and formatting.
      const { output } = await prompt({
        productDescription: input.productDescription,
        shoppingResults: JSON.stringify(shoppingResults, null, 2),
      });

      // Post-process to ensure the Rupee symbol is present, just in case the AI missed it.
      if (output) {
        output.forEach(item => {
            if (item.priceComparisons) {
                item.priceComparisons.forEach(comp => {
                    if (comp.price && !comp.price.startsWith('₹')) {
                        comp.price = `₹${comp.price.trim()}`;
                    }
                });
            }
        });
      }
      
      // The AI might return null or an empty array, which is valid.
      return output || [];
    } catch (error) {
      console.error('AI enrichment failed in getEcoFriendlyRecommendationsFlow, returning fallback data:', error);
      
      // Fallback: Manually format the data without AI enrichment.
      const fallbackOutput: GetEcoFriendlyRecommendationsOutput = shoppingResults.map((item: any) => ({
        name: item.title,
        image: item.thumbnail,
        ecoScore: 50, // A neutral placeholder score
        reason: "This is a potential eco-friendly alternative. AI analysis for a detailed score was unavailable at this moment.",
        priceComparisons: [{
          platform: item.source,
          price: item.price,
          link: item.link
        }]
      }));

      return fallbackOutput;
    }
  }
);
