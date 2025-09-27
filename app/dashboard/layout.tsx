// app/dashboard/layout.tsx

"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Bell, Search, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AppSidebar } from "@/components/layout/app-sidebar";

// Page titles mapping
const pageTitles: Record<string, string> = {
  '/dashboard': 'แดชบอร์ด',
  '/dashboard/vehicles': 'จัดการยางรถ',
  '/dashboard/inventory': '่รายการยาง',
  '/dashboard/maintenance': 'การบำรุงรักษา',
  '/dashboard/reports': 'รายงาน',
  '/dashboard/settings': 'ตั้งค่า',
};

// Generate breadcrumb items from pathname
function generateBreadcrumbs(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  const breadcrumbs = [];

  // Always start with Dashboard
  breadcrumbs.push({
    title: 'แดชบอร์ด',
    href: '/dashboard',
    isCurrentPage: pathname === '/dashboard',
  });

  // Add subsequent segments
  let currentPath = '';
  for (let i = 1; i < segments.length; i++) {
    currentPath += `/${segments[i]}`;
    const fullPath = `/dashboard${currentPath}`;
    const title = pageTitles[fullPath] || segments[i];
    
    breadcrumbs.push({
      title,
      href: fullPath,
      isCurrentPage: pathname === fullPath,
    });
  }

  return breadcrumbs;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const breadcrumbs = generateBreadcrumbs(pathname);
  const currentPageTitle = pageTitles[pathname] || 'แดชบอร์ด';

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4 w-full">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((breadcrumb, index) => (
                  <React.Fragment key={breadcrumb.href}>
                    <BreadcrumbItem className="hidden md:block">
                      {breadcrumb.isCurrentPage ? (
                        <BreadcrumbPage>{breadcrumb.title}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink href={breadcrumb.href}>
                          {breadcrumb.title}
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 && (
                      <BreadcrumbSeparator className="hidden md:block" />
                    )}
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>

            {/* Mobile page title */}
            <div className="md:hidden">
              <span className="font-semibold text-foreground">
                {currentPageTitle}
              </span>
            </div>

            {/* Spacer */}
            <div className="ml-auto flex items-center gap-2">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="ค้นหา..."
                  className="w-64 pl-8 bg-background"
                />
              </div>

              {/* Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-4 w-4" />
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs p-0"
                    >
                      3
                    </Badge>
                    <span className="sr-only">การแจ้งเตือน</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>การแจ้งเตือน</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">เช็คลมยาง - รถสิบล้อ 001</p>
                      <p className="text-xs text-muted-foreground">
                        ครบกำหนดการเช็คลมยางทุก 2 อาทิตย์
                      </p>
                      <p className="text-xs text-muted-foreground">2 ชั่วโมงที่แล้ว</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">ยางใกล้หมดอายุ - เทรลเลอร์ 001</p>
                      <p className="text-xs text-muted-foreground">
                        ยางตำแหน่ง L4 ต้องเปลี่ยนภายใน 1 สัปดาห์
                      </p>
                      <p className="text-xs text-muted-foreground">5 ชั่วโมงที่แล้ว</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">สต็อกยางต่ำ</p>
                      <p className="text-xs text-muted-foreground">
                        ยาง Bridgestone 11R เหลือ 2 เส้น
                      </p>
                      <p className="text-xs text-muted-foreground">1 วันที่แล้ว</p>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-center">
                    <span className="text-sm">ดูการแจ้งเตือนทั้งหมด</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Quick Settings */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
                    <span className="sr-only">ตั้งค่าด่วน</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>ตั้งค่าด่วน</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <span>ตั้งค่าการแจ้งเตือน</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>ธีมแสงสี</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>ภาษา</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <span>ตั้งค่าทั้งหมด</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}