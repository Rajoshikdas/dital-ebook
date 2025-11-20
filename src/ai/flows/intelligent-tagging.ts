'use server';

/**
 * @fileOverview Implements the Intelligent Tagging feature using Genkit to suggest relevant tags and categories for uploaded books.
 *
 * - suggestTagsAndCategories - A function that takes book content as input and returns suggested tags and categories.
 * - TaggingInput - The input type for the suggestTagsAndCategories function.
 * - TaggingOutput - The return type for the suggestTagsAndCategories function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaggingInputSchema = z.object({
  bookContent: z
    .string()
    .describe('The text content extracted from the book for analysis.'),
});
export type TaggingInput = z.infer<typeof TaggingInputSchema>;

const TaggingOutputSchema = z.object({
  suggestedTags: z
    .array(z.string())
    .describe('An array of suggested tags for the book.'),
  suggestedCategories: z
    .array(z.string())
    .describe('An array of suggested categories for the book.'),
});
export type TaggingOutput = z.infer<typeof TaggingOutputSchema>;

export async function suggestTagsAndCategories(
  input: TaggingInput
): Promise<TaggingOutput> {
  return intelligentTaggingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentTaggingPrompt',
  input: {schema: TaggingInputSchema},
  output: {schema: TaggingOutputSchema},
  prompt: `You are an expert librarian tasked with categorizing books.

  Analyze the following book content and suggest relevant tags and categories to improve discoverability and organization.

  Book Content: {{{bookContent}}}

  Provide the output in JSON format.
  `,
});

const intelligentTaggingFlow = ai.defineFlow(
  {
    name: 'intelligentTaggingFlow',
    inputSchema: TaggingInputSchema,
    outputSchema: TaggingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
