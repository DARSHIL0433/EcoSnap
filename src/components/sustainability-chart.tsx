'use client';

import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from 'recharts';
import {
  ChartTooltip,
  ChartTooltipContent,
  ChartContainer,
} from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const chartData = [
  { month: 'January', score: 186 },
  { month: 'February', score: 305 },
  { month: 'March', score: 237 },
  { month: 'April', score: 173 },
  { month: 'May', score: 209 },
  { month: 'June', score: 214 },
  { month: 'July', score: 345 },
  { month: 'August', score: 289 },
];

const chartConfig = {
  score: {
    label: 'Impact Score',
    color: 'hsl(var(--primary))',
  },
};

export function SustainabilityChart() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline">Global Impact Score</CardTitle>
        <CardDescription>+7.5% This Month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end gap-2 mb-4 -mt-4">
            <Button size="sm" variant="ghost">1H</Button>
            <Button size="sm" variant="ghost">1D</Button>
            <Button size="sm" variant="ghost">1W</Button>
            <Button size="sm" variant="ghost" className="bg-primary/10 text-primary">1M</Button>
            <Button size="sm" variant="ghost">ALL</Button>
        </div>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 5,
                right: 10,
                left: 10,
                bottom: 0,
              }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border/50" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
               <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
              <Bar dataKey="score" fill="hsl(var(--primary))" radius={8} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
