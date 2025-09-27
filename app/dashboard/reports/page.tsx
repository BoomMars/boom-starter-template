// app/dashboard/reports/page.tsx

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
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
  ResponsiveContainer,
  Area,
  AreaChart,
  ComposedChart
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  Clock, 
  AlertTriangle,
  Download,
  Calendar,
  FileText,
  Target,
  PieChart as PieChartIcon,
  BarChart3,
  Activity,
  Wrench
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
  profit: {
    label: "กำไร",
    color: "hsl(var(--chart-3))",
  },
  maintenance: {
    label: "ค่าบำรุงรักษา",
    color: "hsl(var(--chart-4))",
  },
  purchase: {
    label: "ค่าซื้อยาง",
    color: "hsl(var(--chart-5))",
  },
};

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState("6months");
  const [reportType, setReportType] = useState("overview");

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">รายงานและวิเคราะห์</h1>
          <p className="text-muted-foreground">
            ติดตามประสิทธิภาพ ROI และต้นทุนการดำเนินงาน
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 เดือนที่แล้ว</SelectItem>
              <SelectItem value="3months">3 เดือนที่แล้ว</SelectItem>
              <SelectItem value="6months">6 เดือนที่แล้ว</SelectItem>
              <SelectItem value="1year">1 ปีที่แล้ว</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            ส่งออกรายงาน
          </Button>
          <Button size="sm">
            <FileText className="h-4 w-4 mr-2" />
            สร้างรายงาน
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard 
          title="ROI ยางรวม" 
          value="324%" 
          change="+12.3%" 
          trend="up"
          icon={<Target className="h-4 w-4" />}
          description="ผลตอบแทนการลงทุนเฉลี่ย"
        />
        <MetricCard 
          title="ต้นทุนต่อกิโลเมตร" 
          value="฿2.85" 
          change="-8.2%" 
          trend="down"
          icon={<DollarSign className="h-4 w-4" />}
          description="ค่าใช้จ่ายเฉลี่ยต่อ km"
        />
        <MetricCard 
          title="อายุยางเฉลี่ย" 
          value="14.2 เดือน" 
          change="+2.1%" 
          trend="up"
          icon={<Clock className="h-4 w-4" />}
          description="อายุการใช้งานเฉลี่ย"
        />
        <MetricCard 
          title="อัตราปัญหา" 
          value="2.3%" 
          change="-15.7%" 
          trend="down"
          icon={<AlertTriangle className="h-4 w-4" />}
          description="ยางที่ต้องเปลี่ยนก่อนกำหนด"
        />
      </div>

      {/* Main Charts */}
      <div className="grid gap-6">
        {/* Chart 1: Financial Performance (Most Important) */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <CardTitle>การวิเคราะห์ต้นทุนและผลตอบแทน</CardTitle>
              </div>
              <Badge variant="outline" className="text-primary border-primary/30">
                ข้อมูลหลัก
              </Badge>
            </div>
            <CardDescription>
              เปรียบเทียบต้นทุนการลงทุน ค่าบำรุงรักษา และรายได้จากการขายยาง
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
              <BarChart data={financialData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="purchase" fill="var(--color-purchase)" />
                <Bar dataKey="maintenance" fill="var(--color-maintenance)" />
                <Bar dataKey="revenue" fill="var(--color-revenue)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Chart 2: Tire Performance by Brand */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-2">
                <PieChartIcon className="h-5 w-5 text-success" />
                <CardTitle>ประสิทธิภาพตามยี่ห้อ</CardTitle>
              </div>
              <CardDescription>
                ROI และอายุการใช้งานเฉลี่ยของยางแต่ละยี่ห้อ
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={brandConfig} className="h-[300px] w-full">
                <PieChart>
                  <Pie
                    data={brandPerformanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="roi"
                  >
                    {brandPerformanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
              <div className="mt-4 space-y-2">
                {brandPerformanceData.map((brand) => (
                  <div key={brand.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: brand.color }}
                      />
                      <span>{brand.name}</span>
                    </div>
                    <div className="flex gap-4 text-muted-foreground">
                      <span>ROI: {brand.roi}%</span>
                      <span>อายุ: {brand.avgLife} เดือน</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Chart 3: Maintenance Trends */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-warning" />
                <CardTitle>แนวโน้มการบำรุงรักษา</CardTitle>
              </div>
              <CardDescription>
                ความถี่และต้นทุนการบำรุงรักษาตามเวลา
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={maintenanceConfig} className="h-[300px] w-full">
                <ComposedChart data={maintenanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar 
                    yAxisId="left" 
                    dataKey="incidents" 
                    fill="var(--color-incidents)"
                    name="จำนวนครั้ง"
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="cost" 
                    stroke="var(--color-cost)" 
                    strokeWidth={3}
                    dot={{ fill: "var(--color-cost)", strokeWidth: 2, r: 4 }}
                    name="ต้นทุน (บาท)"
                  />
                </ComposedChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Chart 4: Vehicle Performance Comparison */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-info" />
              <CardTitle>เปรียบเทียบประสิทธิภาพรถ</CardTitle>
            </div>
            <CardDescription>
              ต้นทุนต่อกิโลเมตรและประสิทธิภาพยางของแต่ละรถ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={vehicleConfig} className="h-[350px] w-full">
              <AreaChart data={vehiclePerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="vehicle" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area 
                  type="monotone" 
                  dataKey="costPerKm" 
                  stackId="1"
                  stroke="var(--color-costPerKm)" 
                  fill="var(--color-costPerKm)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="efficiency" 
                  stackId="2"
                  stroke="var(--color-efficiency)" 
                  fill="var(--color-efficiency)" 
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Insights */}
      <div className="grid gap-4 md:grid-cols-3">
        <InsightCard 
          title="ยางที่ดีที่สุด"
          value="Bridgestone 11R"
          description="ROI สูงสุด 420% และอายุเฉลี่ย 16.2 เดือน"
          trend="positive"
        />
        <InsightCard 
          title="รถที่มีประสิทธิภาพสูงสุด"
          value="รถสิบล้อ 003"
          description="ต้นทุนต่อ km ต่ำสุด ฿2.12"
          trend="positive"
        />
        <InsightCard 
          title="ข้อเสนอแนะ"
          value="เปลี่ยนยาง L4"
          description="รถเทรลเลอร์ 001 ควรเปลี่ยนภายใน 7 วัน"
          trend="neutral"
        />
      </div>
    </div>
  );
}

// Helper Components
interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ReactNode;
  description: string;
}

function MetricCard({ title, value, change, trend, icon, description }: MetricCardProps) {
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
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          {trend === "up" ? (
            <TrendingUp className="h-3 w-3 text-success" />
          ) : (
            <TrendingDown className="h-3 w-3 text-success" />
          )}
          <span className={cn(
            "font-medium",
            trend === "up" ? "text-success" : "text-success"
          )}>
            {change}
          </span>
          <span className="ml-1">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}

interface InsightCardProps {
  title: string;
  value: string;
  description: string;
  trend: "positive" | "negative" | "neutral";
}

function InsightCard({ title, value, description, trend }: InsightCardProps) {
  const trendColors = {
    positive: "border-success/30 bg-success/5",
    negative: "border-destructive/30 bg-destructive/5",
    neutral: "border-warning/30 bg-warning/5",
  };

  return (
    <Card className={cn("shadow-soft", trendColors[trend])}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-lg font-semibold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}

// Mock Data for Charts
const financialData = [
  { month: "ม.ค.", purchase: 850000, maintenance: 125000, revenue: 45000 },
  { month: "ก.พ.", purchase: 720000, maintenance: 98000, revenue: 78000 },
  { month: "มี.ค.", purchase: 920000, maintenance: 145000, revenue: 92000 },
  { month: "เม.ย.", purchase: 650000, maintenance: 87000, revenue: 156000 },
  { month: "พ.ค.", purchase: 780000, maintenance: 112000, revenue: 201000 },
  { month: "มิ.ย.", purchase: 890000, maintenance: 134000, revenue: 187000 },
];

const brandPerformanceData = [
  { name: "Bridgestone", roi: 420, avgLife: 16.2, color: "#0ea5e9" },
  { name: "LingLong", roi: 280, avgLife: 12.8, color: "#10b981" },
  { name: "Michelin", roi: 380, avgLife: 15.1, color: "#f59e0b" },
  { name: "อื่นๆ", roi: 245, avgLife: 11.5, color: "#8b5cf6" },
];

const maintenanceData = [
  { month: "ม.ค.", incidents: 12, cost: 125000 },
  { month: "ก.พ.", incidents: 8, cost: 98000 },
  { month: "มี.ค.", incidents: 15, cost: 145000 },
  { month: "เม.ย.", incidents: 6, cost: 87000 },
  { month: "พ.ค.", incidents: 10, cost: 112000 },
  { month: "มิ.ย.", incidents: 11, cost: 134000 },
];

const vehiclePerformanceData = [
  { vehicle: "รถสิบล้อ 001", costPerKm: 2.85, efficiency: 92 },
  { vehicle: "รถสิบล้อ 002", costPerKm: 3.12, efficiency: 87 },
  { vehicle: "รถสิบล้อ 003", costPerKm: 2.12, efficiency: 96 },
  { vehicle: "เทรลเลอร์ 001", costPerKm: 3.45, efficiency: 82 },
  { vehicle: "เทรลเลอร์ 002", costPerKm: 2.98, efficiency: 89 },
  { vehicle: "กระบะ 001", costPerKm: 1.87, efficiency: 94 },
];

// Additional chart configurations
const brandConfig = {
  roi: {
    label: "ROI (%)",
    color: "hsl(var(--chart-1))",
  },
};

const maintenanceConfig = {
  incidents: {
    label: "จำนวนครั้ง",
    color: "hsl(var(--chart-2))",
  },
  cost: {
    label: "ต้นทุน (บาท)",
    color: "hsl(var(--chart-4))",
  },
};

const vehicleConfig = {
  costPerKm: {
    label: "ต้นทุนต่อ km",
    color: "hsl(var(--chart-3))",
  },
  efficiency: {
    label: "ประสิทธิภาพ (%)",
    color: "hsl(var(--chart-1))",
  },
};