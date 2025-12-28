'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const tabs = [
  { name: 'Inspection', href: 'inspection' },
  { name: 'Repair', href: 'repair' },
  { name: 'History', href: 'history' },
];

export function DeviceTabs({ deviceId }: { deviceId: string }) {
  const pathname = usePathname();
  const activeTab = pathname.split('/').pop();

  return (
    <Tabs defaultValue={activeTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.name} value={tab.href} asChild>
            <Link href={`/repair/devices/${deviceId}/${tab.href}`}>{tab.name}</Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
