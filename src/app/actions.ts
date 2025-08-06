'use server';

import {
  getPersonalizedMeditationRecommendations,
  type PersonalizedMeditationRecommendationOutput,
} from '@/ai/flows/personalized-meditation-recommendation';

export async function fetchRecommendations(
  mood: string,
  progress: string
): Promise<PersonalizedMeditationRecommendationOutput> {
  try {
    const recommendations = await getPersonalizedMeditationRecommendations({
      mood,
      progress,
    });
    return recommendations;
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return {
      recommendations: [],
      reasoning:
        'Sorry, we were unable to generate recommendations at this time. Please try again later.',
    };
  }
}
