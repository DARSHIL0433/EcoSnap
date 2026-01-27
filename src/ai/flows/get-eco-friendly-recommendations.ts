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
      "URL of a relevant, high-quality stock photo from 'images.unsplash.com' or 'picsum.photos' that represents the product."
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
            .describe('Name of the shopping platform (e.g., Amazon, Walmart, Flipkart, Myntra).'),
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
        'A list of price comparisons from major online shopping platforms like Amazon, Walmart, Flipkart, and Myntra.'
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
  prompt: `You are an expert product search assistant. Your goal is to find real, purchasable products that match the user's search query, evaluate their eco-friendliness, and find prices on multiple platforms.

  Here is the process:
  1. First, use the 'searchShopping' tool with the user's product description to find a list of up to 10 relevant real products.
  2. For each of the most relevant products you found, evaluate its potential eco-friendliness based on its name and category. Provide an estimated Eco Score (0-100).
  3. For each selected product, you must then find its price on Amazon, Walmart, Flipkart, and Myntra. To do this, use the 'searchShopping' tool again for each platform, for example with a query like "[Product Name] on Amazon.com".
  4. Populate the 'priceComparisons' array with the results of these searches. Include the platform name, price, and a direct link. If you cannot find the product on a specific platform, do not include an entry for it.
  5. For the 'image' field, you MUST use a relevant, high-quality stock photo URL from 'images.unsplash.com' or 'picsum.photos'.
  6. For the 'reason' field, provide a brief, factual description of the product based on the initial search results.
  
  It is critical that you only use information returned by the 'searchShopping' tool. Do not invent products, prices, or links. If the tool returns no results for the initial search, you must return an empty array.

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
