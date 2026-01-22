import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface DailyGoalProps {
  current: number;
  goal: number;
}

export default function DailyGoal({ current, goal }: DailyGoalProps) {
  const percentage = Math.min(Math.round((current / goal) * 100), 100);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Daily Goal Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold">
            {current} / {goal}
          </span>
          <span className="text-sm text-muted-foreground">{percentage}%</span>
        </div>
        <Progress value={percentage} className="h-2" />
        {percentage >= 100 && (
          <p className="mt-2 text-sm text-success">
            Goal achieved! Great job!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
