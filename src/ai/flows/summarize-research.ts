'use server';

/**
 * @fileOverview Summarizes a research article from a PDF.
 *
 * - summarizeResearchArticle - A function that summarizes a research article.
 * - SummarizeResearchArticleInput - The input type for the summarizeResearchArticle function.
 * - SummarizeResearchArticleOutput - The return type for the summarizeResearchArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeResearchArticleInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      'The research article PDF as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'+
      ' This field is required.'
    ),
});
export type SummarizeResearchArticleInput = z.infer<typeof SummarizeResearchArticleInputSchema>;

const SummarizeResearchArticleOutputSchema = z.object({
  summary: z.string().describe('A summary of the research article.'),
  keyFindings: z.string().describe('The key findings of the research article.'),
  methodologies: z.string().describe('The methodologies used in the research article.'),
});
export type SummarizeResearchArticleOutput = z.infer<typeof SummarizeResearchArticleOutputSchema>;

export async function summarizeResearchArticle(
  input: SummarizeResearchArticleInput
): Promise<SummarizeResearchArticleOutput> {
  return summarizeResearchArticleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeResearchArticlePrompt',
  input: {schema: SummarizeResearchArticleInputSchema},
  output: {schema: SummarizeResearchArticleOutputSchema},
  prompt: `You are an expert research assistant.  Your task is to summarize a research article provided to you, extracting the key findings and methodologies.

Analyze the following research article PDF:

{{media url=pdfDataUri}}
`,
});

const summarizeResearchArticleFlow = ai.defineFlow(
  {
    name: 'summarizeResearchArticleFlow',
    inputSchema: SummarizeResearchArticleInputSchema,
    outputSchema: SummarizeResearchArticleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
