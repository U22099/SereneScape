'use server';
/**
 * @fileOverview AI agent that recommends meditation sessions based on user mood and progress.
 *
 * - getPersonalizedMeditationRecommendations - A function that returns personalized meditation recommendations.
 * - PersonalizedMeditationRecommendationInput - The input type for the getPersonalizedMeditationRecommendations function.
 * - PersonalizedMeditationRecommendationOutput - The return type for the getPersonalizedMeditationRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMeditationRecommendationInputSchema = z.object({
  mood: z
    .string()
    .describe('The current mood of the user (e.g., happy, stressed, anxious).'),
  progress: z
    .string()
    .describe(
      'A summary of the users progress in the app (e.g., sessions completed, time meditated, mood trends).'
    ),
});
export type PersonalizedMeditationRecommendationInput = z.infer<
  typeof PersonalizedMeditationRecommendationInputSchema
>;

const PersonalizedMeditationRecommendationOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe(
      'A list of recommended guided meditation sessions based on the users mood and progress.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the recommendations, considering mood and progress.'
    ),
});
export type PersonalizedMeditationRecommendationOutput = z.infer<
  typeof PersonalizedMeditationRecommendationOutputSchema
>;

export async function getPersonalizedMeditationRecommendations(
  input: PersonalizedMeditationRecommendationInput
): Promise<PersonalizedMeditationRecommendationOutput> {
  return personalizedMeditationRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMeditationRecommendationPrompt',
  input: {schema: PersonalizedMeditationRecommendationInputSchema},
  output: {schema: PersonalizedMeditationRecommendationOutputSchema},
  prompt: `You are a meditation recommendation expert.

You will provide a list of guided meditation sessions that are most relevant to the user, considering their current mood and progress.

Mood: {{{mood}}}
Progress: {{{progress}}}

Consider the users mood and progress when making recommendations. Explain your reasoning for recommending these sessions. The mood is not always necessary, so if there is no mood or the mood is irrelevant, that is okay. Use the progress information as the primary source.

Format your response as a JSON object. The JSON object must have a "recommendations" field which is a list of strings. It must also have a "reasoning" field explaining why the recommendations were chosen.
`,
});

const personalizedMeditationRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedMeditationRecommendationFlow',
    inputSchema: PersonalizedMeditationRecommendationInputSchema,
    outputSchema: PersonalizedMeditationRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
