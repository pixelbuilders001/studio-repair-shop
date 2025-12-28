'use client';

import Link from 'next/link';
import { DeviceCard } from '@/components/repair/device-card';
import { devices } from '@/lib/dummy-data';
import { Wrench, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DevicesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assigned Devices</h1>
          <p className="text-muted-foreground">
            Here are the devices assigned to you for inspection and repair.
          </p>
        </div>
        <Button asChild>
          <Link href="/repair/devices/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Device
          </Link>
        </Button>
      </div>
      {devices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {devices.map((device) => (
            <DeviceCard key={device.id} device={device} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
            <Wrench className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-semibold tracking-tight">No Devices Assigned</h2>
            <p className="text-muted-foreground">Check back later to see new devices in your queue.</p>
        </div>
      )}
    </div>
  );
}
