'use server';

/**
 * @fileOverview An AI agent that provides dynamic feedback on student interventions and dialogue choices during role-playing.
 *
 * - provideDynamicFeedback - A function that provides feedback on student interventions.
 * - ProvideDynamicFeedbackInput - The input type for the provideDynamicFeedback function.
 * - ProvideDynamicFeedbackOutput - The return type for the provideDynamicFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideDynamicFeedbackInputSchema = z.object({
  scenario: z.string().describe('A detailed description of the clinical scenario, including the client demographics, psychological disorder, and context of the interaction.'),
  studentResponse: z.string().describe('The student\u2019s selected intervention or dialogue choice.'),
  previousDialogue: z.string().optional().describe('The previous dialogue between the student and the simulated client.'),
});
export type ProvideDynamicFeedbackInput = z.infer<typeof ProvideDynamicFeedbackInputSchema>;

const ProvideDynamicFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI-generated feedback on the appropriateness and effectiveness of the student\u2019s response, including potential client reactions and insights into therapeutic approaches.'),
});
export type ProvideDynamicFeedbackOutput = z.infer<typeof ProvideDynamicFeedbackOutputSchema>;

export async function provideDynamicFeedback(input: ProvideDynamicFeedbackInput): Promise<ProvideDynamicFeedbackOutput> {
  return provideDynamicFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideDynamicFeedbackPrompt',
  input: {schema: ProvideDynamicFeedbackInputSchema},
  output: {schema: ProvideDynamicFeedbackOutputSchema},
  prompt: `You are an AI-powered assistant designed to provide constructive feedback to psychology students during role-playing exercises. Analyze the student's response within the context of the clinical scenario and previous dialogue (if any), and provide feedback on its appropriateness and effectiveness. Consider potential client reactions and offer insights into different therapeutic approaches.

Clinical Scenario: {{{scenario}}}

Previous Dialogue: {{{previousDialogue}}}

Student Response: {{{studentResponse}}}

Feedback:`,
});

const provideDynamicFeedbackFlow = ai.defineFlow(
  {
    name: 'provideDynamicFeedbackFlow',
    inputSchema: ProvideDynamicFeedbackInputSchema,
    outputSchema: ProvideDynamicFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
