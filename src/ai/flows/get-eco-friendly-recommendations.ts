'use server';
/**
 * @fileOverview This file defines a Genkit flow for searching for products.
 *
 * It takes a product description as input and returns a list of matching products.
 *
 * @fileOverview A Genkit flow to search for products.
 * 
 * - getEcoFriendlyRecommendations - A function that takes a product description and returns matching products.
 * - GetEcoFriendlyRecommendationsInput - The input type for the getEcoFriendlyRecommendations function.
 * - GetEcoFriendlyRecommendationsOutput - The return type for the getEcoFriendlyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetEcoFriendlyRecommendationsInputSchema = z.object({
  productDescription: z
    .string()
    .describe(
      'A detailed description of the product to search for.'
    ),
});
export type GetEcoFriendlyRecommendationsInput = z.infer<
  typeof GetEcoFriendlyRecommendationsInputSchema
>;

const GetEcoFriendlyRecommendationsOutputSchema = z.array(
  z.object({
    image: z.string().describe('URL of the product image. Must be a real, publicly accessible, high-quality image URL.'),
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
            .describe('Direct link to the product on the platform.'),
        })
      )
      .describe('A list with one price comparison from a major online shopping platform.'),
  })
);
export type GetEcoFriendlyRecommendationsOutput = z.infer<
  typeof GetEcoFriendlyRecommendationsOutputSchema
>;

export async function getEcoFriendlyRecommendations(
  input: GetEcoFriendlyRecommendationsInput
): Promise<GetEcoFriendlyRecommendationsOutput> {
  return getEcoFriendlyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ecoFriendlyRecommendationsPrompt',
  input: {schema: GetEcoFriendlyRecommendationsInputSchema},
  output: {schema: GetEcoFriendlyRecommendationsOutputSchema},
  prompt: `You are an expert product search assistant. Your goal is to find a wide variety of real, purchasable products that accurately match the user's search query.

  Based on the following product description, find up to 10 matching products from the same category. For each product, you MUST provide:
  - A real, public, high-quality image URL. The image URL's hostname MUST be one of the following: 'images.unsplash.com', 'picsum.photos', 'm.media-amazon.com', 'images.ulta.com'. The image must be relevant to the product. Do not use placeholder domains or broken links.
  - The correct and full product name.
  - An estimated Eco Score (0-100) based on its category and materials.
  - A brief, factual description of the product (use the 'reason' field for this).
  - A list with one price comparison from a major online shopping platform (e.g., Amazon, Walmart, Target). Provide the platform name, price, and a direct, working link to the product page.

  It is critical that all information, especially the product name, image, and purchase link, is accurate and real. Do not invent products. If you cannot find real products, return an empty array.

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
    const {output} = await prompt(input);
    return output!;
  }
);
