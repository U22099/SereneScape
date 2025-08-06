'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const MeditationTimer = () => {
  const [initialDuration, setInitialDuration] = useState(10 * 60);
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setTimeLeft(initialDuration);
    setIsActive(false);
  }, [initialDuration]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Optional: Play a sound or show a notification
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    if (timeLeft > 0) {
      setIsActive(!isActive);
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(initialDuration);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  const durationOptions = [5, 10, 15];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Meditation Timer</CardTitle>
        <CardDescription>For unguided meditation sessions.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center gap-6">
        <div className="text-7xl font-mono font-bold text-primary tracking-widest">
          {formatTime(timeLeft)}
        </div>
        <div className="flex gap-2">
          {durationOptions.map((min) => (
            <Button
              key={min}
              variant={initialDuration / 60 === min ? 'default' : 'outline'}
              onClick={() => setInitialDuration(min * 60)}
            >
              {min} min
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        <Button onClick={toggleTimer} size="lg" className="w-24">
          {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />}
          {isActive ? 'Pause' : 'Start'}
        </Button>
        <Button onClick={resetTimer} variant="secondary" size="lg">
          <RotateCcw className="mr-2" />
          Reset
        </Button>
      </CardFooter>
    </Card>
  );
};

export default MeditationTimer;
