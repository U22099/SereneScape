'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { BrainCircuit, Frown, HeartPulse, Smile } from 'lucide-react';

type Mood = {
  name: string;
  icon: React.ElementType;
};

const moods: Mood[] = [
  { name: 'Happy', icon: Smile },
  { name: 'Stressed', icon: BrainCircuit },
  { name: 'Anxious', icon: HeartPulse },
  { name: 'Sad', icon: Frown },
];

type MoodTrackerProps = {
  mood: string;
  onMoodChange: (mood: string) => void;
};

const MoodTracker = ({ mood, onMoodChange }: MoodTrackerProps) => {
  return (
    <Card id="mood-tracker" className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">How are you feeling?</CardTitle>
        <CardDescription>Track your mood to see your progress.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {moods.map((m) => (
            <Button
              key={m.name}
              variant={mood === m.name ? 'default' : 'outline'}
              className={cn(
                'flex h-20 flex-col items-center justify-center gap-2 rounded-lg transition-all',
                mood === m.name && 'bg-primary text-primary-foreground'
              )}
              onClick={() => onMoodChange(m.name)}
            >
              <m.icon className="h-8 w-8" />
              <span>{m.name}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MoodTracker;
