'use server';

/**
 * @fileOverview An AI agent that analyzes a product's eco-impact based on an image.
 *
 * - scanProductForEcoAnalysis - A function that handles the product eco-analysis process.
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
  prompt: `You are an AI assistant designed to analyze the eco-impact of products based on images.

  Analyze the product in the provided image and extract the following information:

  - Product Name: The name of the product.
  - Brand: The brand of the product.
  - Packaging Type: The type of packaging used for the product (e.g., plastic, cardboard, glass).
  - Carbon Footprint Estimate: An estimate of the product's carbon footprint.
  - Eco Score: An Eco Score for the product, ranging from 0 to 100, with 100 being the most eco-friendly.
  - Recyclability Level: The recyclability level of the product (e.g., easily recyclable, partially recyclable, not recyclable).
  - Ingredients Safety: Information about the safety of the product's ingredients.
  - Sustainability Rating: A rating of the product's overall sustainability (e.g., excellent, good, fair, poor).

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
        // This case handles a null/undefined response from the AI.
        throw new Error('AI analysis returned no output.');
      }
      return output;
    } catch (error) {
      console.error('Error in scanProductForEcoAnalysisFlow:', error);
      // Instead of throwing an error that crashes the server action,
      // return a fallback object that the UI can gracefully handle.
      const fallbackOutput: ScanProductForEcoAnalysisOutput = {
        productName: 'Analysis Failed',
        brand: 'Service Unavailable',
        packagingType: 'N/A',
        carbonFootprintEstimate: 'N/A',
        ecoScore: 0,
        recyclabilityLevel: 'N/A',
        ingredientsSafety: 'N/A',
        sustainabilityRating:
          'The AI service is currently overloaded. Please try again in a few moments.',
      };
      return fallbackOutput;
    }
  }
);
