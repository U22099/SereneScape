import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Flame, Timer } from 'lucide-react';

const stats = [
  {
    title: 'Minutes Meditated',
    value: '1,240',
    icon: Timer,
  },
  {
    title: 'Sessions Completed',
    value: '82',
    icon: CheckCircle,
  },
  {
    title: 'Current Streak',
    value: '12 Days',
    icon: Flame,
  },
];

const ProgressStats = () => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ProgressStats;
