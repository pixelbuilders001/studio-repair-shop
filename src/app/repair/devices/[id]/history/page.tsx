import { notFound } from 'next/navigation';
import { getDeviceById } from '@/lib/dummy-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Wrench, Package, History as HistoryIcon, User } from 'lucide-react';
import { format } from 'date-fns';

const getIconForAction = (action: string) => {
    if (action.includes('ssigned')) return <Package className="h-5 w-5" />;
    if (action.includes('nspection')) return <Wrench className="h-5 w-5" />;
    if (action.includes('ompleted')) return <CheckCircle className="h-5 w-5" />;
    return <HistoryIcon className="h-5 w-5" />;
};

export default function HistoryPage({ params }: { params: { id: string } }) {
  const device = getDeviceById(params.id);
  if (!device) {
    notFound();
  }

  return (
    <div>
        <h2 className="text-lg font-semibold mb-4">Repair History & Logs</h2>
        <Card>
            <CardContent className="pt-6">
            <div className="relative pl-6">
                <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-3"></div>
                {device.history.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map((log, index) => (
                <div key={log.id} className="relative mb-8 flex items-start">
                    <div className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground -translate-x-1/2">
                    {getIconForAction(log.action)}
                    </div>
                    <div className="ml-8 w-full">
                        <div className="flex justify-between items-center">
                            <p className="font-semibold">{log.action}</p>
                            <p className="text-xs text-muted-foreground">{format(new Date(log.timestamp), "MMM d, yyyy 'at' h:mm a")}</p>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                            <User className="h-3 w-3 mr-1.5" /> 
                            <span>{log.technician}</span>
                        </div>
                        {log.notes && (
                            <p className="mt-2 text-sm p-3 bg-muted rounded-md border">{log.notes}</p>
                        )}
                    </div>
                </div>
                ))}
            </div>
            </CardContent>
        </Card>
    </div>
  );
}
