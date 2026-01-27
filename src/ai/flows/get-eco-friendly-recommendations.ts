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
        .slice(0, 20)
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
  prompt: `You are an expert product search assistant. Your goal is to find eco-friendly alternatives that match the user's search query and present them with price comparisons.

  Here is the process:
  1. First, use the 'searchShopping' tool with a broad query based on the user's product description. Search for "eco-friendly {{{productDescription}}}". This will give you a list of products from various online stores.
  2. From the search results, identify 3-5 distinct eco-friendly products.
  3. For each distinct product you've identified, group together all the different prices and sellers found in the single search result.
  4. Populate the 'priceComparisons' array with these sellers and prices. Use the 'source' field from the search result as the 'platform'. Only include platforms like Amazon, Walmart, Flipkart, and Myntra.
  5. For each product, also provide an estimated Eco Score (0-100) and a brief 'reason' for the recommendation.
  6. For the 'image' field, you MUST use a relevant, high-quality stock photo URL from 'images.unsplash.com' or 'picsum.photos'.
  7. It is critical that you only use information returned by the 'searchShopping' tool. Do not invent products, prices, or links. If the tool returns no results, you must return an empty array.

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
