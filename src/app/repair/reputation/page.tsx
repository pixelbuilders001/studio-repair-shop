import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { reputation } from '@/lib/dummy-data';
import { CircleHelp } from 'lucide-react';
import { Chart as ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

const chartData = [
  { metric: 'Quality', score: reputation.qualityScore },
  { metric: 'SLA', score: reputation.slaAdherence },
  { metric: 'Transparency', score: reputation.transparencyScore },
];

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

function ReputationChart() {
    return (
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                    dataKey="metric"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis domain={[0, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="score" fill="var(--color-score)" radius={4} />
            </BarChart>
        </ChartContainer>
    )
}

export default function ReputationPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reputation & Performance</h1>
        <p className="text-muted-foreground">
          An overview of your performance metrics and how your score is calculated.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Quality Score</CardTitle>
            <CardDescription>Based on successful repairs and low return rates.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">{reputation.qualityScore}%</div>
            <Progress value={reputation.qualityScore} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>SLA Adherence</CardTitle>
            <CardDescription>Percentage of repairs completed on time.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-accent">{reputation.slaAdherence}%</div>
            <Progress value={reputation.slaAdherence} className="mt-2" indicatorClassName="bg-accent" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Return Rate</CardTitle>
            <CardDescription>Devices returned by customers post-repair.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-destructive">{reputation.returnRate}%</div>
            <p className="text-xs text-muted-foreground">Lower is better</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Transparency Score</CardTitle>
            <CardDescription>Clarity in inspection and cost updates.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-yellow-500">{reputation.transparencyScore}%</div>
            <Progress value={reputation.transparencyScore} className="mt-2" indicatorClassName="bg-yellow-500" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
              <ReputationChart />
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <CircleHelp className="h-5 w-5 text-muted-foreground" />
                    <CardTitle>How is the score calculated?</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-4">
                <p>Your reputation is a weighted average of several key performance indicators (KPIs).</p>
                <ul className="list-disc list-inside space-y-2">
                    <li><strong>Quality Score (40%):</strong> Measured by device diagnostics post-repair and customer feedback. Fewer device returns increase this score.</li>
                    <li><strong>SLA Adherence (30%):</strong> Timeliness of completing inspections and repairs within the agreed-upon service level agreement (SLA).</li>
                    <li><strong>Transparency (20%):</strong> Based on accurate initial inspections, clear communication of revised costs, and detailed repair logs.</li>
                    <li><strong>Return Rate (10%):</strong> The percentage of devices that are returned with issues after your repair. A lower rate is better and boosts your overall score.</li>
                </ul>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
