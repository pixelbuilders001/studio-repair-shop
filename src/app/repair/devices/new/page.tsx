import { AddDeviceForm } from '@/components/repair/add-device-form';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewDevicePage() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-8 w-8" asChild>
            <Link href="/repair/devices">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to devices</span>
            </Link>
        </Button>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight">Register New Device</h1>
      </div>
      <AddDeviceForm />
    </div>
  );
}
