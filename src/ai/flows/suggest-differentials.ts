'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting differential diagnoses based on patient data.
 *
 * - suggestDifferentials - A function that takes patient data as input and returns a ranked list of potential diagnoses with confidence ratings and supporting evidence.
 * - SuggestDifferentialsInput - The input type for the suggestDifferentials function.
 * - SuggestDifferentialsOutput - The return type for the suggestDifferentials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDifferentialsInputSchema = z.object({
  patientData: z.string().describe('Comprehensive patient data including symptoms, medical history, and imaging results.'),
  literature: z.string().optional().describe('Relevant medical literature that can be used to aid in diagnosis.'),
});
export type SuggestDifferentialsInput = z.infer<typeof SuggestDifferentialsInputSchema>;

const SuggestionSchema = z.object({
    diagnosis: z.string().describe('A potential diagnosis.'),
    confidence: z.number().describe('A confidence rating (0-1) for the diagnosis.'),
    evidence: z.string().describe('Supporting evidence from patient data and/or literature.')
});

const SuggestDifferentialsOutputSchema = z.array(SuggestionSchema).describe('A ranked list of potential diagnoses with confidence ratings and supporting evidence.');
export type SuggestDifferentialsOutput = z.infer<typeof SuggestDifferentialsOutputSchema>;

export async function suggestDifferentials(input: SuggestDifferentialsInput): Promise<SuggestDifferentialsOutput> {
  return suggestDifferentialsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDifferentialsPrompt',
  input: {schema: SuggestDifferentialsInputSchema},
  output: {schema: SuggestDifferentialsOutputSchema},
  prompt: `You are an expert neurosurgeon. Analyze the following patient data and suggest a ranked list of potential diagnoses with confidence ratings and supporting evidence. Return a JSON array of diagnoses.

Patient Data:
{{patientData}}

Relevant Literature:
{{literature}}

Format your response as a JSON array of objects, each with 'diagnosis', 'confidence', and 'evidence' fields. Sort by confidence, highest first.
`,
});

const suggestDifferentialsFlow = ai.defineFlow(
  {
    name: 'suggestDifferentialsFlow',
    inputSchema: SuggestDifferentialsInputSchema,
    outputSchema: SuggestDifferentialsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
