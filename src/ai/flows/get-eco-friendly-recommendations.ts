'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating eco-friendly product recommendations.
 *
 * It takes a product description as input and returns a list of alternative, more sustainable products.
 *
 * @fileOverview A Genkit flow to get eco-friendly product recommendations.
 * 
 * - getEcoFriendlyRecommendations - A function that takes a product description and returns eco-friendly alternatives.
 * - GetEcoFriendlyRecommendationsInput - The input type for the getEcoFriendlyRecommendations function.
 * - GetEcoFriendlyRecommendationsOutput - The return type for the getEcoFriendlyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetEcoFriendlyRecommendationsInputSchema = z.object({
  productDescription: z
    .string()
    .describe(
      'A detailed description of the product for which eco-friendly alternatives are needed.'
    ),
});
export type GetEcoFriendlyRecommendationsInput = z.infer<
  typeof GetEcoFriendlyRecommendationsInputSchema
>;

const GetEcoFriendlyRecommendationsOutputSchema = z.array(
  z.object({
    image: z.string().describe('URL of the alternative product image.'),
    name: z.string().describe('Name of the alternative product.'),
    ecoScore: z
      .number()
      .describe('Eco Score of the alternative product (0-100).'),
    reason: z
      .string()
      .describe('Why this product is a better eco-friendly choice.'),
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
      .describe('A list of prices from different shopping platforms.'),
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
  prompt: `You are an AI assistant designed to provide users with eco-friendly alternative product recommendations.

  Based on the following product description, suggest 5-7 alternative products that are more sustainable.

  Product Description: {{{productDescription}}}

  For each alternative, include:
  - An image URL (image). This must be a real, publicly accessible, and high-quality image URL from a known domain like images.unsplash.com or picsum.photos. Ensure the image is relevant to the product. Do not use placeholder domains or broken links.
  - The product name (name)
  - An Eco Score (0-100) (ecoScore)
  - A brief reason why it is a better eco-friendly choice (reason)
  - A list of price comparisons from 2-3 different major online shopping platforms (e.g., Amazon, Walmart, Target, Flipkart). For each platform, provide the platform name, the price as a string (e.g., "$19.99"), and a direct link to the product page.

  Ensure that the Eco Score is a number between 0 and 100.
  Prioritize products with higher Eco Scores and clearly articulate the environmental benefits of each suggested alternative.
  Format the output as a JSON array of objects as described in the output schema.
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
