'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

const chartData = [
  { month: 'Jan', co2Saved: 2.5, greenShifted: 1.1 },
  { month: 'Feb', co2Saved: 3.1, greenShifted: 1.4 },
  { month: 'Mar', co2Saved: 4.2, greenShifted: 2.0 },
  { month: 'Apr', co2Saved: 5.0, greenShifted: 2.5 },
  { month: 'May', co2Saved: 6.8, greenShifted: 3.1 },
  { month: 'Jun', co2Saved: 7.5, greenShifted: 3.8 },
];

const chartConfig = {
  co2Saved: {
    label: 'CO₂ Saved (Tons)',
    color: 'hsl(var(--primary))',
  },
  greenShifted: {
    label: 'Green Shifted ($M)',
    color: 'hsl(var(--secondary-foreground))',
  },
} satisfies ChartConfig;

export function SustainabilityChart() {
  return (
    <Card className="glass-card w-full">
      <CardHeader>
        <CardTitle>Monthly Impact Growth</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(value) => `${value}`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar
              dataKey="co2Saved"
              fill="var(--color-co2Saved)"
              radius={4}
              name="CO₂ Saved (Tons)"
            />
            <Bar
              dataKey="greenShifted"
              fill="var(--color-greenShifted)"
              radius={4}
              name="Green Shifted ($M)"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
