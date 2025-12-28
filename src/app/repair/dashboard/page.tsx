import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { devices, recentActivity, reputation } from '@/lib/dummy-data';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { Smartphone, Wrench, CheckCircle, Star, Clock } from 'lucide-react';
import { StatusBadge } from '@/components/repair/status-badge';

export default function DashboardPage() {
  const summary = {
    assigned: devices.length,
    inRepair: devices.filter(d => d.status === 'In Repair' || d.status === 'Inspection Approved').length,
    completed: devices.filter(d => d.status === 'Repaired').length,
    reputation: reputation.qualityScore,
  };

  const slaAdherence = reputation.slaAdherence;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Here&apos;s a summary of your repair activities.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Devices Assigned</CardTitle>
            <Smartphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.assigned}</div>
            <p className="text-xs text-muted-foreground">Total devices in queue</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Repair</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.inRepair}</div>
            <p className="text-xs text-muted-foreground">Currently being worked on</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Repairs</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{summary.completed}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reputation Score</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.reputation}/100</div>
            <p className="text-xs text-muted-foreground">Based on quality and speed</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Repair SLA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  'text-3xl font-bold',
                  slaAdherence >= 95 ? 'text-green-600' : slaAdherence >= 80 ? 'text-yellow-500' : 'text-red-500'
                )}
              >
                {slaAdherence}%
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">SLA Adherence</p>
                <p className="text-xs text-muted-foreground">
                  Percentage of repairs completed within the deadline.
                </p>
              </div>
            </div>
            <Progress value={slaAdherence} className="mt-4" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">
                    by {activity.technician} &bull; {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
