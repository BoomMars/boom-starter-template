// app/dashboard/layout.tsx

"use client";

import { useState, useEffect } from "react";
import { 
  Truck, 
  Package, 
  Wrench, 
  BarChart3, 
  Home,
  Menu,
  User,
  Settings,
  Bell,
  Search,
  ChevronDown,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Types
interface User {
  id: string;
  name: string;
  email: string;
  role: 'manager' | 'mechanic' | 'warehouse';
  avatar?: string;
}

interface NavItem {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  roles: ('manager' | 'mechanic' | 'warehouse')[];
  badge?: string | number;
}

const NAVIGATION_ITEMS: NavItem[] = [
  {
    key: 'dashboard',
    label: 'แดชบอร์ด',
    icon: Home,
    href: '/dashboard',
    roles: ['manager', 'mechanic', 'warehouse'],
  },
  {
    key: 'vehicles',
    label: 'จัดการยางรถ',
    icon: Truck,
    href: '/dashboard/vehicles',
    roles: ['manager', 'mechanic'],
    badge: '40',
  },
  {
    key: 'inventory',
    label: 'คลังยาง',
    icon: Package,
    href: '/dashboard/inventory',
    roles: ['manager', 'warehouse'],
    badge: '24',
  },
  {
    key: 'maintenance',
    label: 'การบำรุงรักษา',
    icon: Wrench,
    href: '/dashboard/maintenance',
    roles: ['manager', 'mechanic'],
    badge: '3',
  },
  {
    key: 'reports',
    label: 'รายงาน',
    icon: BarChart3,
    href: '/dashboard/reports',
    roles: ['manager'],
  },
];

const MOCK_USER: User = {
  id: '1',
  name: 'ผู้ดูแลระบบ',
  email: 'admin@tiremanager.com',
  role: 'manager',
};

// This layout component ONLY handles the dashboard structure
export default function DashboardLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const user = MOCK_USER; // In real app, get from auth context

  // Load sidebar state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tire-manager-sidebar-collapsed');
    if (saved !== null) {
      setSidebarCollapsed(JSON.parse(saved));
    }
  }, []);

  // Save sidebar state to localStorage
  const toggleSidebarCollapsed = () => {
    const newState = !sidebarCollapsed;
    setSidebarCollapsed(newState);
    localStorage.setItem('tire-manager-sidebar-collapsed', JSON.stringify(newState));
  };

  // Close mobile sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('mobile-sidebar');
      const menuButton = document.getElementById('mobile-menu-button');
      
      if (sidebarOpen && sidebar && menuButton && 
          !sidebar.contains(event.target as Node) &&
          !menuButton.contains(event.target as Node)) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sidebarOpen]);

  // Filter navigation based on user role
  const availableNavItems = NAVIGATION_ITEMS.filter(item => 
    item.roles.includes(user.role)
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className={cn(
        "hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:z-40 transition-all duration-300",
        sidebarCollapsed ? "lg:w-16" : "lg:w-64"
      )}>
        <div className="flex flex-col h-full bg-white border-r border-gray-200 shadow-sm">
          {/* Logo Section */}
          <div className={cn(
            "flex items-center px-4 py-4 border-b border-gray-200",
            sidebarCollapsed ? "justify-center" : "justify-between"
          )}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-white" />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <h1 className="text-lg font-bold text-gray-900">TireManager</h1>
                  <p className="text-xs text-gray-600">Pro</p>
                </div>
              )}
            </div>
            {!sidebarCollapsed && (
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebarCollapsed}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {availableNavItems.map((item) => (
              <NavLink
                key={item.key}
                item={item}
                collapsed={sidebarCollapsed}
                active={false} // Implement active state logic
              />
            ))}
          </nav>

          {/* Collapse Toggle - Desktop */}
          {sidebarCollapsed && (
            <div className="p-3 border-t border-gray-200">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebarCollapsed}
                className="w-full text-gray-500 hover:text-gray-700"
              >
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* User Section */}
          {!sidebarCollapsed && (
            <div className="p-3 border-t border-gray-200">
              <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50 cursor-pointer">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-600 capitalize">{user.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <aside
        id="mobile-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 shadow-lg transform transition-transform duration-300 lg:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Logo Section */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">TireManager</h1>
                <p className="text-xs text-gray-600">Pro</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {availableNavItems.map((item) => (
              <NavLink
                key={item.key}
                item={item}
                collapsed={false}
                active={false}
                onClick={() => setSidebarOpen(false)}
              />
            ))}
          </nav>

          {/* Mobile User Section */}
          <div className="p-3 border-t border-gray-200">
            <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50 cursor-pointer">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-600 capitalize">{user.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn(
        "flex-1 flex flex-col",
        "lg:ml-64",
        sidebarCollapsed && "lg:ml-16"
      )}>
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Left side - Mobile menu + Search */}
            <div className="flex items-center gap-4">
              <Button
                id="mobile-menu-button"
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-500 hover:text-gray-700"
              >
                <Menu className="w-5 h-5" />
              </Button>

              {/* Desktop collapse button */}
              {sidebarCollapsed && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleSidebarCollapsed}
                  className="hidden lg:flex text-gray-500 hover:text-gray-700"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              )}

              {/* Search */}
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="ค้นหา..."
                  className="pl-10 w-64 bg-gray-50 border-0 focus:bg-white"
                />
              </div>
            </div>

            {/* Right side - Notifications + Settings */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5 text-gray-500" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs p-0"
                >
                  3
                </Badge>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-5 h-5 text-gray-500" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

// Navigation Link Component
interface NavLinkProps {
  item: NavItem;
  collapsed: boolean;
  active: boolean;
  onClick?: () => void;
}

function NavLink({ item, collapsed, active, onClick }: NavLinkProps) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        active
          ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900",
        collapsed && "justify-center"
      )}
      title={collapsed ? item.label : undefined}
    >
      <Icon className={cn("flex-shrink-0", collapsed ? "w-5 h-5" : "w-4 h-4")} />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <Badge 
              variant={active ? "default" : "secondary"} 
              className="text-xs"
            >
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </a>
  );
}