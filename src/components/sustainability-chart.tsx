'use client';

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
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
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value}`}
            />
            <ChartTooltip
              cursor={true}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <defs>
              <linearGradient id="fillCo2" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-co2Saved)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-co2Saved)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillGreenShifted" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-greenShifted)"
                  stopOpacity={0.7}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-greenShifted)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="co2Saved"
              type="natural"
              fill="url(#fillCo2)"
              stroke="var(--color-co2Saved)"
              strokeWidth={2}
              stackId="a"
            />
            <Area
              dataKey="greenShifted"
              type="natural"
              fill="url(#fillGreenShifted)"
              stroke="var(--color-greenShifted)"
              strokeWidth={2}
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
