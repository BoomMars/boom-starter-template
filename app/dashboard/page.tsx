// app/dashboard/page.tsx

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Truck, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Wrench,
  Package,
  BarChart3,
  Activity,
  Target,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Eye
} from "lucide-react";
import { cn } from "@/lib/utils";

// Chart configuration for consistent theming
const chartConfig = {
  revenue: {
    label: "รายได้",
    color: "hsl(var(--chart-1))",
  },
  cost: {
    label: "ค่าใช้จ่าย", 
    color: "hsl(var(--chart-2))",
  },
  maintenance: {
    label: "ค่าบำรุงรักษา",
    color: "hsl(var(--chart-3))",
  },
  good: {
    label: "สภาพดี",
    color: "hsl(var(--success))",
  },
  warning: {
    label: "ต้องดูแล",
    color: "hsl(var(--warning))",
  },
  critical: {
    label: "เปลี่ยนด่วน",
    color: "hsl(var(--destructive))",
  },
};

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState("6months");

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">แดชบอร์ด</h1>
          <p className="text-muted-foreground">
            ภาพรวมการดำเนินงานระบบจัดการยางรถบรรทุก
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            6 เดือนที่แล้ว
          </Button>
          <Button size="sm">
            <Eye className="h-4 w-4 mr-2" />
            รายงานเต็ม
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard 
          title="ROI เฉลี่ย" 
          value="324%" 
          change="+12.3%" 
          trend="up"
          icon={<Target className="h-4 w-4" />}
          description="ผลตอบแทนการลงทุนยาง"
        />
        <KPICard 
          title="ต้นทุน/กม." 
          value="฿2.85" 
          change="-8.2%" 
          trend="down"
          icon={<DollarSign className="h-4 w-4" />}
          description="ค่าใช้จ่ายเฉลี่ยต่อกิโลเมตร"
        />
        <KPICard 
          title="รถทำงาน" 
          value="37/40" 
          change="+2" 
          trend="up"
          icon={<Truck className="h-4 w-4" />}
          description="คันที่พร้อมใช้งาน"
        />
        <KPICard 
          title="ยางต้องดูแล" 
          value="18" 
          change="-3" 
          trend="down"
          icon={<AlertTriangle className="h-4 w-4" />}
          description="เส้นที่ต้องการความสนใจ"
        />
      </div>



      {/* Quick Actions & Alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Alerts */}
        <Card className="lg:col-span-2 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              การแจ้งเตือนล่าสุด
            </CardTitle>
            <CardDescription>
              เหตุการณ์สำคัญที่ต้องดำเนินการ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border",
                  alert.severity === 'high' ? 'bg-destructive/5 border-destructive/30' :
                  alert.severity === 'medium' ? 'bg-warning/5 border-warning/30' :
                  'bg-info/5 border-info/30'
                )}>
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-2",
                    alert.severity === 'high' ? 'bg-destructive' :
                    alert.severity === 'medium' ? 'bg-warning' : 'bg-info'
                  )} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{alert.title}</span>
                      <Badge variant="outline" className="text-xs">
                        {alert.vehicle}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{alert.description}</p>
                    <div className="text-xs text-muted-foreground mt-1">{alert.time}</div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-info" />
              สถิติด่วน
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">ยางในคลัง</span>
                <span className="font-medium">24 เส้น</span>
              </div>
              <Progress value={67} className="h-2" />
              <div className="text-xs text-muted-foreground">67% ของความจุคลัง</div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">อายุยางเฉลี่ย</span>
                <span className="font-medium">14.2 เดือน</span>
              </div>
              <Progress value={79} className="h-2" />
              <div className="text-xs text-muted-foreground">79% ของอายุใช้งาน</div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">การบำรุงรักษาทันเวลา</span>
                <span className="font-medium">92%</span>
              </div>
              <Progress value={92} className="h-2" />
              <div className="text-xs text-success">เป้าหมาย: 90%</div>
            </div>
            
            <div className="pt-2 border-t">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">มูลค่าสินทรัพย์รวม</span>
                <span className="text-lg font-bold text-primary">
                  ฿{totalAssetValue.toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Helper Components
interface KPICardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ReactNode;
  description: string;
}

function KPICard({ title, value, change, trend, icon, description }: KPICardProps) {
  return (
    <Card className="shadow-soft">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
          {trend === "up" ? (
            <ArrowUpRight className="h-3 w-3 text-success" />
          ) : (
            <ArrowDownRight className="h-3 w-3 text-success" />
          )}
          <span className={cn(
            "font-medium",
            trend === "up" && change.startsWith('+') ? "text-success" : 
            trend === "down" && change.startsWith('-') ? "text-success" :
            "text-destructive"
          )}>
            {change}
          </span>
          <span className="ml-1">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}

// Mock Data
const financialData = [
  { month: "เม.ย.", cost: 850000, maintenance: 125000, revenue: 89000 },
  { month: "พ.ค.", cost: 720000, maintenance: 98000, revenue: 156000 },
  { month: "มิ.ย.", cost: 920000, maintenance: 145000, revenue: 201000 },
  { month: "ก.ค.", cost: 650000, maintenance: 87000, revenue: 187000 },
  { month: "ส.ค.", cost: 780000, maintenance: 112000, revenue: 234000 },
  { month: "ก.ย.", cost: 890000, maintenance: 134000, revenue: 276000 },
];

const totalExpenses = financialData.reduce((sum, data) => sum + data.cost, 0);
const totalMaintenance = financialData.reduce((sum, data) => sum + data.maintenance, 0);
const totalRevenue = financialData.reduce((sum, data) => sum + data.revenue, 0);

const tireStatusData = [
  { name: "สภาพดี", count: 284, percentage: 71, color: "hsl(var(--success))" },
  { name: "ต้องดูแล", count: 89, percentage: 22, color: "hsl(var(--warning))" },
  { name: "เปลี่ยนด่วน", count: 18, percentage: 5, color: "hsl(var(--destructive))" },
  { name: "ว่าง", count: 9, percentage: 2, color: "hsl(var(--muted-foreground))" },
];

const performanceData = [
  { month: "เม.ย.", costPerKm: 3.12, efficiency: 85 },
  { month: "พ.ค.", costPerKm: 2.95, efficiency: 87 },
  { month: "มิ.ย.", costPerKm: 3.05, efficiency: 86 },
  { month: "ก.ค.", costPerKm: 2.78, efficiency: 89 },
  { month: "ส.ค.", costPerKm: 2.91, efficiency: 88 },
  { month: "ก.ย.", costPerKm: 2.85, efficiency: 90 },
];

const maintenanceSchedule = [
  {
    id: 1,
    type: "เช็คลมยาง",
    vehicle: "รถสิบล้อ 001",
    description: "เช็คลมยางทุก 2 อาทิตย์",
    dueDate: "วันนี้",
    status: "due-soon",
    priority: "medium"
  },
  {
    id: 2,
    type: "สลับยาง",
    vehicle: "เทรลเลอร์ 001",
    description: "สลับยางตามระยะทาง 15,000 km",
    dueDate: "3 ต.ค.",
    status: "scheduled",
    priority: "medium"
  },
  {
    id: 3,
    type: "เปลี่ยนยาง",
    vehicle: "รถสิบล้อ 004",
    description: "ยาง L4 สึกหรอเกินกำหนด",
    dueDate: "เกิน 2 วัน",
    status: "overdue",
    priority: "high"
  },
  {
    id: 4,
    type: "ตรวจสอบ",
    vehicle: "รถหกล้อ 002",
    description: "ตรวจสอบประจำเดือน",
    dueDate: "7 ต.ค.",
    status: "scheduled",
    priority: "low"
  }
];

const recentAlerts = [
  {
    id: 1,
    title: "ยางต้องเปลี่ยนด่วน",
    description: "ยาง L4 และ R4 ของรถสิบล้อ 004 สึกหรอเกินกำหนด",
    vehicle: "รถสิบล้อ 004",
    time: "2 ชั่วโมงที่แล้ว",
    severity: "high"
  },
  {
    id: 2,
    title: "ใกล้ครบกำหนดเช็คลม",
    description: "รถสิบล้อ 001 ครบกำหนดเช็คลมยางทุก 2 อาทิตย์",
    vehicle: "รถสิบล้อ 001",
    time: "5 ชั่วโมงที่แล้ว",
    severity: "medium"
  },
  {
    id: 3,
    title: "สต็อกยางต่ำ",
    description: "ยาง Bridgestone 11R เหลือ 3 เส้น ควรสั่งซื้อเพิ่ม",
    vehicle: "คลังสินค้า",
    time: "1 วันที่แล้ว",
    severity: "medium"
  },
  {
    id: 4,
    title: "การบำรุงรักษาเสร็จสิ้น",
    description: "สลับยางเทรลเลอร์ 002 เสร็จเรียบร้อย",
    vehicle: "เทรลเลอร์ 002",
    time: "2 วันที่แล้ว",
    severity: "low"
  }
];

const totalAssetValue = 4250000;