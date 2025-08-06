import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Button } from '../ui/button';
import { PlayCircle } from 'lucide-react';

const meditations = [
  {
    title: 'Morning Gratitude',
    description: 'Start your day with a positive mindset and a grateful heart.',
    duration: '10 min',
    category: 'Stress',
    image: 'https://placehold.co/600x400',
    "data-ai-hint": "sunrise calm"
  },
  {
    title: 'Deep Sleep Relaxation',
    description: 'A calming journey to help you fall asleep faster and sleep deeper.',
    duration: '20 min',
    category: 'Sleep',
    image: 'https://placehold.co/600x400',
    "data-ai-hint": "night sky"
  },
  {
    title: 'Mindful Focus',
    description: 'Enhance your concentration and productivity with this guided session.',
    duration: '15 min',
    category: 'Focus',
    image: 'https://placehold.co/600x400',
    "data-ai-hint": "zen garden"
  },
  {
    title: 'Stress Relief Breathwork',
    description: 'Use the power of your breath to release tension and find calm.',
    duration: '5 min',
    category: 'Stress',
    image: 'https://placehold.co/600x400',
    "data-ai-hint": "ocean waves"
  },
];

const GuidedMeditations = () => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Guided Meditations</CardTitle>
        <CardDescription>Explore our library of sessions for any need.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {meditations.map((meditation) => (
          <Card key={meditation.title} className="overflow-hidden flex flex-col">
            <div className="relative h-40 w-full">
              <Image
                src={meditation.image}
                alt={meditation.title}
                fill
                className="object-cover"
                data-ai-hint={meditation['data-ai-hint']}
              />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-headline">{meditation.title}</CardTitle>
              <CardDescription className="text-sm">{meditation.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between items-center mt-auto pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline">{meditation.category}</Badge>
                <span>{meditation.duration}</span>
              </div>
              <Button size="icon" variant="ghost">
                <PlayCircle className="h-6 w-6" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
};

export default GuidedMeditations;
