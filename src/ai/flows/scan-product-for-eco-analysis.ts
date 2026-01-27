'use server';

/**
 * @fileOverview An AI agent that analyzes a product's eco-impact based on an image and provides recommendations.
 *
 * - scanProductForEcoAnalysis - A function that handles the product eco-analysis and recommendation process.
 * - ScanProductForEcoAnalysisInput - The input type for the scanProductForEcoAnalysis function.
 * - ScanProductForEcoAnalysisOutput - The return type for the scanProductForEcoAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanProductForEcoAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ScanProductForEcoAnalysisInput = z.infer<typeof ScanProductForEcoAnalysisInputSchema>;

const ScanProductForEcoAnalysisOutputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  brand: z.string().describe('The brand of the product.'),
  packagingType: z.string().describe('The type of packaging used for the product.'),
  carbonFootprintEstimate: z.string().describe("An estimate of the product's carbon footprint."),
  ecoScore: z.number().describe('An Eco Score for the product, ranging from 0 to 100.'),
  recyclabilityLevel: z.string().describe('The recyclability level of the product.'),
  ingredientsSafety: z.string().describe("Information about the safety of the product's ingredients."),
  sustainabilityRating: z.string().describe("A rating of the product's overall sustainability."),
  recommendations: z.array(
    z.object({
      image: z.string().describe("URL of a relevant, high-quality stock photo from 'images.unsplash.com' or 'picsum.photos' that represents the alternative product."),
      name: z.string().describe('Name of the alternative product.'),
      ecoScore: z.number().describe('Eco Score of the alternative product (0-100).'),
      reason: z.string().describe('Why this product is a better eco-friendly choice.'),
      priceComparisons: z.array(
        z.object({
          platform: z.string().describe('Name of the shopping platform (e.g., Amazon, Walmart).'),
          price: z.string().describe('Price of the product on the platform (e.g., "$19.99").'),
          link: z.string().describe('Direct link to the product on the platform.'),
        })
      ).describe('A list of prices from one major online shopping platform.'),
    })
  ).describe('A list containing one eco-friendly alternative product recommendation.')
});
export type ScanProductForEcoAnalysisOutput = z.infer<typeof ScanProductForEcoAnalysisOutputSchema>;

export async function scanProductForEcoAnalysis(
  input: ScanProductForEcoAnalysisInput
): Promise<ScanProductForEcoAnalysisOutput> {
  return scanProductForEcoAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanProductForEcoAnalysisPrompt',
  input: {schema: ScanProductForEcoAnalysisInputSchema},
  output: {schema: ScanProductForEcoAnalysisOutputSchema},
  prompt: `You are an AI assistant designed to analyze the eco-impact of products based on images and provide eco-friendly recommendations.

  Analyze the product in the provided image and extract the following information:

  - Product Name: The name of the product.
  - Brand: The brand of the product.
  - Packaging Type: The type of packaging used for the product (e.g., plastic, cardboard, glass).
  - Carbon Footprint Estimate: An estimate of the product's carbon footprint.
  - Eco Score: An Eco Score for the product, ranging from 0 to 100, with 100 being the most eco-friendly.
  - Recyclability Level: The recyclability level of the product (e.g., easily recyclable, partially recyclable, not recyclable).
  - Ingredients Safety: Information about the safety of the product's ingredients.
  - Sustainability Rating: A rating of the product's overall sustainability (e.g., excellent, good, fair, poor).

  After analyzing the product, suggest **one** more sustainable alternative product. For this alternative, include:
  - An image URL (image). This must be a relevant, high-quality stock image URL from 'images.unsplash.com' or 'picsum.photos'. Do not use any other domains. Ensure the image is relevant to the product.
  - The product name (name).
  - An Eco Score (0-100) (ecoScore).
  - A brief reason why it is a better eco-friendly choice (reason).
  - A list of price comparisons from up to 1 major online shopping platform (e.g., Amazon, Walmart, Target, Flipkart). For each platform, provide the platform name, the price as a string (e.g., "$19.99"), and a direct link to the product page.

  Provide your full response as a single JSON object that matches the output schema.

  Image: {{media url=photoDataUri}}`,
});

const scanProductForEcoAnalysisFlow = ai.defineFlow(
  {
    name: 'scanProductForEcoAnalysisFlow',
    inputSchema: ScanProductForEcoAnalysisInputSchema,
    outputSchema: ScanProductForEcoAnalysisOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      if (!output) {
        throw new Error('AI analysis returned no output.');
      }
      return output;
    } catch (error) {
      console.error('Error in scanProductForEcoAnalysisFlow:', error);
      throw new Error('The product analysis service failed. Please try again later.');
    }
  }
);
