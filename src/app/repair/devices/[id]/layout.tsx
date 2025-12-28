import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getDeviceById } from '@/lib/dummy-data';
import { getPlaceholderImageById } from '@/lib/placeholder-images';
import { DeviceTabs } from '@/components/repair/device-tabs';
import { StatusBadge } from '@/components/repair/status-badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function DeviceDetailLayout({
  params,
  children,
}: {
  params: { id: string };
  children: React.ReactNode;
}) {
  const device = getDeviceById(params.id);

  if (!device) {
    notFound();
  }

  const image = getPlaceholderImageById(device.imageId);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-8 w-8" asChild>
            <Link href="/repair/devices">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to devices</span>
            </Link>
        </Button>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight truncate">{device.model}</h1>
        <StatusBadge status={device.status} className="ml-auto" />
      </div>
      
      <Card>
        <CardContent className="p-4 md:p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {image && (
              <div className="relative aspect-video md:aspect-square rounded-lg overflow-hidden md:col-span-1">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="md:col-span-2 flex flex-col">
              <DeviceTabs deviceId={device.id} />
              <div className="pt-6 flex-grow">{children}</div>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
