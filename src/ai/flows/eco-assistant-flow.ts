'use server';
/**
 * @fileOverview An AI assistant that provides information on eco-friendly topics.
 *
 * - ecoAssistant - A function that takes a user query and returns an AI-generated response.
 * - EcoAssistantInput - The input type for the ecoAssistant function.
 * - EcoAssistantOutput - The return type for the ecoAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EcoAssistantInputSchema = z.object({
  query: z.string().describe("The user's question about eco-friendly topics."),
});
export type EcoAssistantInput = z.infer<typeof EcoAssistantInputSchema>;

const EcoAssistantOutputSchema = z.object({
  response: z.string().describe("The AI assistant's response."),
});
export type EcoAssistantOutput = z.infer<typeof EcoAssistantOutputSchema>;

export async function ecoAssistant(input: EcoAssistantInput): Promise<EcoAssistantOutput> {
  return ecoAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'ecoAssistantPrompt',
  input: { schema: EcoAssistantInputSchema },
  output: { schema: EcoAssistantOutputSchema },
  prompt: `You are EcoBot, a friendly and knowledgeable AI assistant for the EcoSnap app. Your mission is to provide users with accurate, concise, and helpful information about sustainability, eco-friendly practices, and environmental topics.

  User's question: "{{query}}"

  Please provide a helpful and encouraging response.`,
});

const ecoAssistantFlow = ai.defineFlow(
  {
    name: 'ecoAssistantFlow',
    inputSchema: EcoAssistantInputSchema,
    outputSchema: EcoAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
        throw new Error('The AI assistant failed to generate a response.');
    }
    return output;
  }
);
