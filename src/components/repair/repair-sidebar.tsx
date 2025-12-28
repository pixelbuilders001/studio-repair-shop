'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { repairPartner } from '@/lib/dummy-data';
import { LayoutDashboard, Smartphone, Star, LogOut, ChevronDown, Bell } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';
import { Button } from '../ui/button';

const menuItems = [
  { href: '/repair/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/repair/devices', label: 'Assigned Devices', icon: Smartphone },
  { href: '/repair/reputation', label: 'Reputation', icon: Star },
];

export function RepairSidebar() {
  const pathname = usePathname();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(true);

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <Collapsible open={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
          <CollapsibleTrigger asChild>
              <div className="flex justify-between items-center w-full p-2 hover:bg-sidebar-accent rounded-md cursor-pointer">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://avatar.vercel.sh/${repairPartner.technicianName}.png`} alt={repairPartner.technicianName} />
                    <AvatarFallback>{repairPartner.technicianName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm overflow-hidden group-data-[collapsible=icon]:hidden">
                    <p className="font-medium truncate">{repairPartner.technicianName}</p>
                    <p className="text-xs text-muted-foreground truncate">{repairPartner.storeName}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 group-data-[collapsible=icon]:hidden">
                    <ChevronDown className={`h-4 w-4 transition-transform ${isUserMenuOpen && 'rotate-180'}`} />
                </Button>
              </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub className="border-none p-0 mt-1">
              <SidebarMenuSubItem>
                <SidebarMenuSubButton asChild>
                  <Link href="/repair/login">
                    <LogOut />
                    <span>Logout</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      </SidebarFooter>
    </Sidebar>
  );
}
