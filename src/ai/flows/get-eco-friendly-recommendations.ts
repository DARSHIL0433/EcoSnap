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
import { z } from 'zod';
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
    image: z.string().describe(
      "URL of the product's image from the search results."
    ),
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
            .describe('Price of the product on the platform (e.g., "$19.99").'),
          link: z
            .string()
            .optional()
            .describe('Direct link to the product on the platform.'),
        })
      )
      .describe(
        'A list with one price comparison from a major online shopping platform.'
      ),
  })
);
export type GetEcoFriendlyRecommendationsOutput = z.infer<
  typeof GetEcoFriendlyRecommendationsOutputSchema
>;

const searchShopping = ai.defineTool(
  {
    name: 'searchShopping',
    description:
      'Search for products on Google Shopping to find real, purchasable items. Use this to get product names, prices, links, and images.',
    inputSchema: z.object({ query: z.string() }),
    outputSchema: z.array(
      z.object({
        title: z.string(),
        price: z.string(),
        link: z.string().optional(),
        thumbnail: z.string(),
        source: z.string(),
      })
    ),
  },
  async ({ query }) => {
    if (!process.env.SERPAPI_API_KEY) {
      throw new Error('SERPAPI_API_KEY is not set in the environment.');
    }
    try {
      const response = await getJson({
        engine: 'google_shopping',
        q: query,
        api_key: process.env.SERPAPI_API_KEY,
      });

      if (!response.shopping_results) {
        return [];
      }

      return response.shopping_results
        .slice(0, 10)
        .map((item: any) => ({
          title: item.title,
          price: item.price,
          link: item.link || item.product_link,
          thumbnail: item.thumbnail,
          source: item.source,
        }));
    } catch (e) {
      console.error("SerpAPI search failed:", e);
      // Return an empty array or throw, depending on desired error handling
      return [];
    }
  }
);

export async function getEcoFriendlyRecommendations(
  input: GetEcoFriendlyRecommendationsInput
): Promise<GetEcoFriendlyRecommendationsOutput> {
  return getEcoFriendlyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ecoFriendlyRecommendationsPrompt',
  input: { schema: GetEcoFriendlyRecommendationsInputSchema },
  output: { schema: GetEcoFriendlyRecommendationsOutputSchema },
  tools: [searchShopping],
  prompt: `You are an expert product search assistant. Your goal is to find real, purchasable products that match the user's search query and then evaluate their eco-friendliness.

  1. First, use the 'searchShopping' tool with the user's product description to find a list of real products.
  2. From the tool's results, select up to 10 of the most relevant products.
  3. For each selected product, evaluate its potential eco-friendliness based on its name and category. Provide an estimated Eco Score (0-100).
  4. For the 'reason' field, provide a brief, factual description of the product based on the search results.
  5. Format the output according to the schema. Use the 'thumbnail' from the search result for the 'image' field. Create a single-item array for 'priceComparisons' using the 'source' field for 'platform', and the 'price' and 'link' (if available) fields from the search result.

  It is critical that you only use information returned by the 'searchShopping' tool. Do not invent products, prices, or links. If the tool returns no results, you must return an empty array.

  Product to search for: {{{productDescription}}}
`,
});

const getEcoFriendlyRecommendationsFlow = ai.defineFlow(
  {
    name: 'getEcoFriendlyRecommendationsFlow',
    inputSchema: GetEcoFriendlyRecommendationsInputSchema,
    outputSchema: GetEcoFriendlyRecommendationsOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
