'use client';

import { useState } from 'react';
import GuidedMeditations from '@/components/dashboard/guided-meditations';
import MeditationTimer from '@/components/dashboard/meditation-timer';
import MoodTracker from '@/components/dashboard/mood-tracker';
import ProgressStats from '@/components/dashboard/progress-stats';
import Recommendations from '@/components/dashboard/recommendations';

export default function DashboardPage() {
  const [mood, setMood] = useState<string>('Calm');
  const progressSummary = "User has completed 12 sessions, totaling 180 minutes of meditation. Mood has been trending towards 'Calm' over the last week.";

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-headline font-bold tracking-tight">Welcome to SereneScape</h1>
        <p className="text-muted-foreground">Your personal sanctuary for mindfulness and relaxation.</p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div id="progress" className="lg:col-span-3">
          <ProgressStats />
        </div>
        
        <div id="mood" className="lg:col-span-1">
          <MoodTracker mood={mood} onMoodChange={setMood} />
        </div>

        <div id="recommendations" className="lg:col-span-2">
          <Recommendations mood={mood} progress={progressSummary} />
        </div>
        
        <div id="guided-meditations" className="lg:col-span-2">
          <GuidedMeditations />
        </div>

        <div id="timer" className="lg:col-span-1">
          <MeditationTimer />
        </div>
      </div>
    </div>
  );
}
