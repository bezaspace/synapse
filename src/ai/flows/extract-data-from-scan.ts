'use server';
/**
 * @fileOverview Extracts data and insights from a medical scan image.
 *
 * - extractDataFromScan - A function that extracts data from a scan.
 * - ExtractDataFromScanInput - The input type for the extractDataFromScan function.
 * - ExtractDataFromScanOutput - The return type for the extractDataFromScan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractDataFromScanInputSchema = z.object({
  scanDataUri: z
    .string()
    .describe(
      "A medical scan image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractDataFromScanInput = z.infer<typeof ExtractDataFromScanInputSchema>;

const ExtractDataFromScanOutputSchema = z.object({
  insights: z.string().describe('Insights extracted from the scan.'),
});
export type ExtractDataFromScanOutput = z.infer<typeof ExtractDataFromScanOutputSchema>;

export async function extractDataFromScan(input: ExtractDataFromScanInput): Promise<ExtractDataFromScanOutput> {
  return extractDataFromScanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractDataFromScanPrompt',
  input: {schema: ExtractDataFromScanInputSchema},
  output: {schema: ExtractDataFromScanOutputSchema},
  prompt: `You are an expert medical imaging analyst.

You will analyze the provided medical scan image and extract relevant data and insights that would be useful to a clinician. Focus on identifying potential issues and key observations.

Scan Image: {{media url=scanDataUri}}

Provide a concise summary of your findings.`,
});

const extractDataFromScanFlow = ai.defineFlow(
  {
    name: 'extractDataFromScanFlow',
    inputSchema: ExtractDataFromScanInputSchema,
    outputSchema: ExtractDataFromScanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
