'use server';
/**
 * @fileOverview AI flow to summarize property details based on user criteria.
 *
 * - summarizeMatchingProperties - A function that summarizes matching properties.
 * - SummarizeMatchingPropertiesInput - The input type for the summarizeMatchingProperties function.
 * - SummarizeMatchingPropertiesOutput - The return type for the summarizeMatchingProperties function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMatchingPropertiesInputSchema = z.object({
  propertyDetails: z
    .string()
    .describe('Detailed description of the property including all features.'),
  userCriteria: z
    .string()
    .describe(
      'The users specific criteria for a property, including desired features and location.'
    ),
});
export type SummarizeMatchingPropertiesInput = z.infer<
  typeof SummarizeMatchingPropertiesInputSchema
>;

const SummarizeMatchingPropertiesOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the property, highlighting features that match the users criteria.'
    ),
  desirabilityScore: z
    .number()
    .describe(
      'A numerical score (1-100) indicating how well the property matches the users criteria, considering all factors.'
    ),
});
export type SummarizeMatchingPropertiesOutput = z.infer<
  typeof SummarizeMatchingPropertiesOutputSchema
>;

export async function summarizeMatchingProperties(
  input: SummarizeMatchingPropertiesInput
): Promise<SummarizeMatchingPropertiesOutput> {
  return summarizeMatchingPropertiesFlow(input);
}

const summarizeMatchingPropertiesPrompt = ai.definePrompt({
  name: 'summarizeMatchingPropertiesPrompt',
  input: {schema: SummarizeMatchingPropertiesInputSchema},
  output: {schema: SummarizeMatchingPropertiesOutputSchema},
  prompt: `You are an expert real estate analyst tasked with evaluating properties based on specific user criteria.

  Given the following property details and user criteria, provide a concise summary of the property, highlighting the features that match the users criteria. Also, provide a numerical score (1-100) indicating how well the property matches the users criteria, considering all factors.

  Property Details: {{{propertyDetails}}}
  User Criteria: {{{userCriteria}}}

  Summary: 
  Desirability Score:`, // Ensure the prompt ends in expected output format.
});

const summarizeMatchingPropertiesFlow = ai.defineFlow(
  {
    name: 'summarizeMatchingPropertiesFlow',
    inputSchema: SummarizeMatchingPropertiesInputSchema,
    outputSchema: SummarizeMatchingPropertiesOutputSchema,
  },
  async input => {
    const {output} = await summarizeMatchingPropertiesPrompt(input);
    return output!;
  }
);
