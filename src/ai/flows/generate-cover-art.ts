'use server';

/**
 * @fileOverview A cover art generation AI agent.
 *
 * - generateCoverArt - A function that handles the cover art generation process.
 * - GenerateCoverArtInput - The input type for the generateCoverArt function.
 * - GenerateCoverArtOutput - The return type for the generateCoverArt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCoverArtInputSchema = z.object({
  genre: z.string().describe('The genre of the music.'),
  mood: z.string().describe('The mood of the music.'),
  prompt: z.string().optional().describe('Optional prompt to guide the image generation.'),
});
export type GenerateCoverArtInput = z.infer<typeof GenerateCoverArtInputSchema>;

const GenerateCoverArtOutputSchema = z.object({
  coverArtDataUri: z
    .string()
    .describe(
      'The generated cover art as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GenerateCoverArtOutput = z.infer<typeof GenerateCoverArtOutputSchema>;

export async function generateCoverArt(input: GenerateCoverArtInput): Promise<GenerateCoverArtOutput> {
  return generateCoverArtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCoverArtPrompt',
  input: {schema: GenerateCoverArtInputSchema},
  output: {schema: GenerateCoverArtOutputSchema},
  prompt: `Generate a unique cover art for a music track with the following characteristics:

Genre: {{{genre}}}
Mood: {{{mood}}}

{{#if prompt}}
Additional prompt: {{{prompt}}}
{{/if}}

The cover art should be visually appealing and suitable for use on music streaming platforms.  Return the image as a data URI.
`,
});

const generateCoverArtFlow = ai.defineFlow(
  {
    name: 'generateCoverArtFlow',
    inputSchema: GenerateCoverArtInputSchema,
    outputSchema: GenerateCoverArtOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: prompt(input).prompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    return {coverArtDataUri: media!.url!};
  }
);
