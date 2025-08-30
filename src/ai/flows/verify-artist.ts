// This file uses server-side code.
'use server';

/**
 * @fileOverview An AI agent that verifies if a user is a serious techno/house artist persona based on social links.
 *
 * - verifyArtist - A function that handles the artist verification process.
 * - VerifyArtistInput - The input type for the verifyArtist function.
 * - VerifyArtistOutput - The return type for the verifyArtist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyArtistInputSchema = z.object({
  socialLinks: z
    .string()
    .describe('A comma-separated list of social media links provided by the user.'),
});
export type VerifyArtistInput = z.infer<typeof VerifyArtistInputSchema>;

const VerifyArtistOutputSchema = z.object({
  isLegitimateArtist: z
    .boolean()
    .describe('Whether the social links indicate a legitimate techno/house artist.'),
  confidence: z
    .number()
    .describe('A confidence score (0-1) representing the certainty of the verification.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the verification decision.'),
});
export type VerifyArtistOutput = z.infer<typeof VerifyArtistOutputSchema>;

export async function verifyArtist(input: VerifyArtistInput): Promise<VerifyArtistOutput> {
  return verifyArtistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'verifyArtistPrompt',
  input: {schema: VerifyArtistInputSchema},
  output: {schema: VerifyArtistOutputSchema},
  prompt: `You are an AI assistant that verifies the legitimacy of techno and house music artists based on their provided social media links.

  Analyze the following social media links:
  {{socialLinks}}

  Determine if these links suggest a serious and active artist persona in the techno/house music scene.
  Consider factors such as:
  - Presence of original music content
  - Engagement with fans and other artists
  - Consistency of branding and aesthetic
  - Evidence of live performances or DJ sets

  Based on your analysis, set the 'isLegitimateArtist' field to true or false. Provide a 'confidence' score (0-1) reflecting your certainty in the decision. Explain your reasoning in the 'reasoning' field.

  Ensure that the output strictly follows the VerifyArtistOutputSchema format.`,
});

const verifyArtistFlow = ai.defineFlow(
  {
    name: 'verifyArtistFlow',
    inputSchema: VerifyArtistInputSchema,
    outputSchema: VerifyArtistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
