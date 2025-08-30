'use server';
/**
 * @fileOverview AI Meme Generator flow.
 *
 * - generateMeme - A function that generates a meme based on a text prompt and an optional reference image.
 * - GenerateMemeInput - The input type for the generateMeme function.
 * - GenerateMemeOutput - The return type for the generateMeme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateMemeInputSchema = z.object({
  prompt: z.string().describe('The text prompt for generating the meme.'),
  referenceImage: z
    .string()
    .optional()
    .describe(
      "An optional reference image as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateMemeInput = z.infer<typeof GenerateMemeInputSchema>;

const GenerateMemeOutputSchema = z.object({
  memeImage: z
    .string()
    .describe(
      'The generated meme image as a data URI that includes a MIME type and uses Base64 encoding.'
    ),
});
export type GenerateMemeOutput = z.infer<typeof GenerateMemeOutputSchema>;

export async function generateMeme(input: GenerateMemeInput): Promise<GenerateMemeOutput> {
  return generateMemeFlow(input);
}

const generateMemePrompt = ai.definePrompt({
  name: 'generateMemePrompt',
  input: {schema: GenerateMemeInputSchema},
  output: {schema: GenerateMemeOutputSchema},
  prompt: `You are a meme generator. Create a meme based on the following prompt: {{{prompt}}}. {referenceImage ?  Use the reference image to create an on-brand meme.  : ''}  Here is the reference image if provided: {{#if referenceImage}} {{media url=referenceImage}} {{/if}}. Return the generated meme as a data URI.
`,
});

const generateMemeFlow = ai.defineFlow(
  {
    name: 'generateMemeFlow',
    inputSchema: GenerateMemeInputSchema,
    outputSchema: GenerateMemeOutputSchema,
  },
  async input => {
    const {
      media
    } = await ai.generate({
      prompt: [
        input.prompt,
        ...(input.referenceImage ? [{media: {url: input.referenceImage}}] : []),
      ],
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    return {memeImage: media!.url};
  }
);
