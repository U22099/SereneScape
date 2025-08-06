'use client';

import { useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { fetchRecommendations } from '@/app/actions';
import type { PersonalizedMeditationRecommendationOutput } from '@/ai/flows/personalized-meditation-recommendation';
import { Lightbulb, Sparkles } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { Separator } from '../ui/separator';

type RecommendationsProps = {
  mood: string;
  progress: string;
};

const Recommendations = ({ mood, progress }: RecommendationsProps) => {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<PersonalizedMeditationRecommendationOutput | null>(null);

  const handleGetRecommendations = () => {
    startTransition(async () => {
      const res = await fetchRecommendations(mood, progress);
      setResult(res);
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="text-primary" />
          Personalized Recommendations
        </CardTitle>
        <CardDescription>AI-powered suggestions based on your mood and progress.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {isPending ? (
          <div className="space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Separator className="my-4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
          </div>
        ) : result ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg font-headline">Recommended for you:</h3>
              <ul className="list-disc list-inside mt-2 space-y-1 text-foreground/80">
                {result.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
            <Separator className="my-4" />
            <div>
              <h3 className="font-semibold text-lg font-headline flex items-center gap-2">
                <Lightbulb className="text-yellow-400" />
                Reasoning
              </h3>
              <p className="mt-2 text-foreground/80">{result.reasoning}</p>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground flex flex-col items-center justify-center h-full">
            <p>Click the button to get your personalized recommendations.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGetRecommendations} disabled={isPending} className="w-full">
          {isPending ? 'Generating...' : 'Get Recommendations'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Recommendations;
