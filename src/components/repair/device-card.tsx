import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/repair/status-badge';
import type { Device } from '@/lib/types';
import { getPlaceholderImageById } from '@/lib/placeholder-images';
import { Clock, DollarSign, ChevronRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DeviceCardProps {
  device: Device;
}

export function DeviceCard({ device }: DeviceCardProps) {
  const image = getPlaceholderImageById(device.imageId);

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader className="p-0">
        {image && (
          <div className="relative aspect-video">
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg mb-2">{device.model}</CardTitle>
            <StatusBadge status={device.status} />
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">Reported Issues:</p>
        <ul className="list-disc list-inside text-sm space-y-1">
          {device.reportedIssues.map((issue, index) => (
            <li key={index}>{issue}</li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4 flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-between gap-4">
        <div className='space-y-2'>
            <div className="flex items-center text-sm">
                <DollarSign className="h-4 w-4 mr-2 text-muted-foreground" />
                <span className="font-semibold">{device.expectedPrice.toFixed(2)}</span>
                <span className="text-muted-foreground ml-1">(Expected)</span>
            </div>
            <div className="flex items-center text-sm">
                <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>SLA: {formatDistanceToNow(new Date(device.slaDeadline), { addSuffix: true })}</span>
            </div>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link href={`/repair/devices/${device.id}/inspection`}>
            View Details <ChevronRight className="ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
