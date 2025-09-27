// components/app-sidebar.tsx

"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import {
  Truck,
  Package,
  Wrench,
  BarChart3,
  Home,
  Settings,
  User,
  ChevronDown,
  ChevronUp,
  Bell,
  LogOut,
  UserCircle,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuBadge,
  SidebarRail,
} from "@/components/ui/sidebar";

// Types
interface User {
  id: string;
  name: string;
  email: string;
  role: 'manager' | 'mechanic' | 'warehouse';
  avatar?: string;
}

interface NavItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  roles: readonly ('manager' | 'mechanic' | 'warehouse')[];
}

// Navigation data
const navigationData = {
  main: [
    {
      title: "แดชบอร์ด",
      url: "/dashboard",
      icon: Home,
      roles: ['manager', 'mechanic', 'warehouse'] as const,
    },
  ],
  operations: [
    {
      title: "จัดการยางรถ",
      url: "/dashboard/vehicles",
      icon: Truck,
      badge: "40",
      roles: ['manager', 'mechanic'] as const,
    },
    {
      title: "รายการยาง",
      url: "/dashboard/inventory",
      icon: Package,
      badge: "24",
      roles: ['manager', 'warehouse'] as const,
    },
    {
      title: "การบำรุงรักษา",
      url: "/dashboard/maintenance",
      icon: Wrench,
      badge: "3",
      roles: ['manager', 'mechanic'] as const,
    },
  ],
  management: [
    {
      title: "รายงาน",
      url: "/dashboard/reports",
      icon: BarChart3,
      roles: ['manager'] as const,
    },
    {
      title: "ตั้งค่า",
      url: "/dashboard/settings",
      icon: Settings,
      roles: ['manager'] as const,
    },
  ],
};

// Mock user data - in real app, get from auth context
const MOCK_USER: User = {
  id: '1',
  name: 'ผู้ดูแลระบบ',
  email: 'admin@tiremanager.com',
  role: 'manager',
};

// Main sidebar component
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const user = MOCK_USER; // In real app, get from auth context

  // Filter navigation based on user role
  const filterNavByRole = (items: NavItem[]) => 
    items.filter(item => item.roles.includes(user.role));

  const filteredNavigation = {
    main: filterNavByRole(navigationData.main),
    operations: filterNavByRole(navigationData.operations),
    management: filterNavByRole(navigationData.management),
  };

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <div className="flex items-center gap-3">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700">
                  <Truck className="size-4 text-white" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">TireManager Pro</span>
                  <span className="truncate text-xs text-muted-foreground">
                    ระบบจัดการยางมืออาชีพ
                  </span>
                </div>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* Main Navigation */}
        {filteredNavigation.main.length > 0 && (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredNavigation.main.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.url}
                      tooltip={item.title}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Operations */}
        {filteredNavigation.operations.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>การดำเนินงาน</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredNavigation.operations.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.url}
                      tooltip={item.title}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge 
                        className={cn(
                          item.title === "การบำรุงรักษา" && item.badge !== "0" 
                            ? "bg-orange-100 text-orange-700" 
                            : ""
                        )}
                      >
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Management */}
        {filteredNavigation.management.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>การจัดการ</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {filteredNavigation.management.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.url}
                      tooltip={item.title}
                    >
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-muted">
                    <User className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{user.name}</span>
                    <span className="truncate text-xs text-muted-foreground capitalize">
                      {getRoleDisplayName(user.role)}
                    </span>
                  </div>
                  <ChevronUp className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-muted">
                      <User className="size-4" />
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{user.name}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <UserCircle className="mr-2 size-4" />
                  โปรไฟล์
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell className="mr-2 size-4" />
                  การแจ้งเตือน
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 size-4" />
                  ตั้งค่า
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <HelpCircle className="mr-2 size-4" />
                  ความช่วยเหลือ
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600 focus:text-red-600">
                  <LogOut className="mr-2 size-4" />
                  ออกจากระบบ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      
      <SidebarRail />
    </Sidebar>
  );
}

// Helper function to get role display name
function getRoleDisplayName(role: User['role']): string {
  const roleNames = {
    manager: 'ผู้จัดการ',
    mechanic: 'ช่าง',
    warehouse: 'คลังสินค้า',
  };
  return roleNames[role] || role;
}