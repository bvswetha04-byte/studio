'use server';

/**
 * @fileOverview This flow analyzes student intervention choices in case studies and predicts likely client reactions.
 *
 * - analyzeInterventionChoices - A function that handles the analysis of intervention choices and predicts client reactions.
 * - AnalyzeInterventionChoicesInput - The input type for the analyzeInterventionChoices function.
 * - AnalyzeInterventionChoicesOutput - The return type for the analyzeInterventionChoices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeInterventionChoicesInputSchema = z.object({
  caseStudyDescription: z
    .string()
    .describe('A description of the case study, including client demographics and psychological disorder.'),
  studentInterventionChoices: z
    .string()
    .describe('A description of the student intervention choices.'),
});
export type AnalyzeInterventionChoicesInput = z.infer<typeof AnalyzeInterventionChoicesInputSchema>;

const AnalyzeInterventionChoicesOutputSchema = z.object({
  predictedClientReaction: z
    .string()
    .describe('The predicted client reaction to the intervention choices.'),
  rationale: z
    .string()
    .describe('The rationale behind the predicted client reaction.'),
});
export type AnalyzeInterventionChoicesOutput = z.infer<typeof AnalyzeInterventionChoicesOutputSchema>;

export async function analyzeInterventionChoices(
  input: AnalyzeInterventionChoicesInput
): Promise<AnalyzeInterventionChoicesOutput> {
  return analyzeInterventionChoicesFlow(input);
}

const analyzeInterventionChoicesPrompt = ai.definePrompt({
  name: 'analyzeInterventionChoicesPrompt',
  input: {schema: AnalyzeInterventionChoicesInputSchema},
  output: {schema: AnalyzeInterventionChoicesOutputSchema},
  prompt: `You are an AI assistant designed to analyze student intervention choices in psychology case studies and predict likely client reactions.

  Based on the case study description and the student's intervention choices, predict the client's reaction and provide a rationale for your prediction.

  Case Study Description: {{{caseStudyDescription}}}
  Student Intervention Choices: {{{studentInterventionChoices}}}

  Predicted Client Reaction: 
  Rationale: `,
});

const analyzeInterventionChoicesFlow = ai.defineFlow(
  {
    name: 'analyzeInterventionChoicesFlow',
    inputSchema: AnalyzeInterventionChoicesInputSchema,
    outputSchema: AnalyzeInterventionChoicesOutputSchema,
  },
  async input => {
    const {output} = await analyzeInterventionChoicesPrompt(input);
    return output!;
  }
);
