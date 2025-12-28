'use client';

import { usePathname } from 'next/navigation';
import { RepairSidebar } from '@/components/repair/repair-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function RepairLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/repair/login';

  return (
    <SidebarProvider>
      {!isLoginPage && <RepairSidebar />}
      <SidebarInset>
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
