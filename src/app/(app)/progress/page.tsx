'use client';

import * as React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ChartTooltipContent,
  ChartContainer,
  ChartTooltip,
} from '@/components/ui/chart';
import { progressData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, CheckCircle, Target } from 'lucide-react';

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Your Progress</h1>
        <p className="text-muted-foreground">
          Monitor your learning journey and identify areas for growth.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cases Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {progressData.casesCompleted}
            </div>
            <p className="text-xs text-muted-foreground">+2 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skills Mastered</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {progressData.skillsMastered}
            </div>
            <p className="text-xs text-muted-foreground">
              New skill: Behavioral Activation
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progressData.averageScore}%</div>
            <p className="text-xs text-muted-foreground">
              Trending upwards
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Skill Improvement Over Time</CardTitle>
          <CardDescription>
            Tracking your proficiency in key therapeutic skills.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              Empathy: { label: 'Empathy', color: 'hsl(var(--chart-1))' },
              'Cognitive Restructuring': {
                label: 'Cognitive Restructuring',
                color: 'hsl(var(--chart-2))',
              },
              'Behavioral Activation': {
                label: 'Behavioral Activation',
                color: 'hsl(var(--chart-3))',
              },
            }}
            className="h-[300px] w-full"
          >
            <LineChart
              data={progressData.skillImprovement}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Line
                dataKey="Empathy"
                type="monotone"
                stroke="var(--color-Empathy)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey="Cognitive Restructuring"
                type="monotone"
                stroke="var(--color-Cognitive Restructuring)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                dataKey="Behavioral Activation"
                type="monotone"
                stroke="var(--color-Behavioral Activation)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Completed Case History</CardTitle>
          <CardDescription>A log of your completed simulations.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Case Title</TableHead>
                <TableHead className="text-center">Date Completed</TableHead>
                <TableHead className="text-right">Score</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {progressData.completedCases.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.title}</TableCell>
                  <TableCell className="text-center">{c.date}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={c.score > 90 ? 'default' : 'secondary'}
                      className={c.score > 90 ? 'bg-green-600/20 text-green-700 dark:text-green-400 border-green-600/30' : ''}
                    >
                      {c.score}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
