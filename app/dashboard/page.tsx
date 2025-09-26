// app/dashboard/page.tsx

"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Truck, 
  Package, 
  AlertTriangle, 
  CheckCircle,
  DollarSign,
  TrendingUp,
  Clock,
  Bell,
  Calendar,
  Wrench,
  BarChart3,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Plus,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Welcome Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="รถทั้งหมด" 
          value="40" 
          change="+2 จากเดือนที่แล้ว"
          changeType="positive"
          icon={<Truck className="h-4 w-4" />} 
          variant="info"
        />
        <StatCard 
          title="ยางใช้อยู่" 
          value="156" 
          change="สถานะปกติ"
          icon={<CheckCircle className="h-4 w-4" />} 
          variant="success"
        />
        <StatCard 
          title="ยางในคลัง" 
          value="24" 
          change="-6 จากสัปดาห์ที่แล้ว"
          changeType="negative"
          icon={<Package className="h-4 w-4" />} 
          variant="primary"
        />
        <StatCard 
          title="ต้องเปลี่ยนด่วน" 
          value="8" 
          change="จำเป็นต้องดำเนินการ"
          changeType="warning"
          icon={<AlertTriangle className="h-4 w-4" />} 
          variant="warning"
        />
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Financial Overview */}
        <Card className="lg:col-span-4 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-success/10">
                <DollarSign className="h-5 w-5 text-success" />
              </div>
              สรุปการเงิน - เดือนกันยายน 2024
            </CardTitle>
            <CardDescription>
              รายรับ-รายจ่ายของระบบการจัดการยาง
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-3 p-4 rounded-lg bg-destructive/5 border border-destructive/10">
                  <p className="text-sm font-medium text-muted-foreground">รายจ่าย</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold financial-negative">-260,400</span>
                    <span className="text-sm text-muted-foreground">บาท</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm financial-negative">
                    <ArrowUpRight className="h-3 w-3" />
                    <span>+12% จากเดือนที่แล้ว</span>
                  </div>
                </div>
                <div className="space-y-3 p-4 rounded-lg bg-success/5 border border-success/10">
                  <p className="text-sm font-medium text-muted-foreground">รายรับ</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold financial-positive">+58,000</span>
                    <span className="text-sm text-muted-foreground">บาท</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm financial-positive">
                    <ArrowUpRight className="h-3 w-3" />
                    <span>+8% จากเดือนที่แล้ว</span>
                  </div>
                </div>
                <div className="space-y-3 p-4 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm font-medium text-muted-foreground">ยอดสุทธิ</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold financial-negative">-202,400</span>
                    <span className="text-sm text-muted-foreground">บาท</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm financial-negative">
                    <ArrowDownRight className="h-3 w-3" />
                    <span>เพิ่มขึ้นจากเดือนที่แล้ว</span>
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex justify-between items-center p-2 rounded-md hover:bg-muted/30 transition-colors">
                  <span className="text-sm text-muted-foreground">ค่าซื้อยางใหม่</span>
                  <span className="font-medium financial-negative">-245,000 บาท</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-md hover:bg-muted/30 transition-colors">
                  <span className="text-sm text-muted-foreground">ค่าซ่อมบำรุง</span>
                  <span className="font-medium financial-negative">-15,400 บาท</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-md hover:bg-muted/30 transition-colors">
                  <span className="text-sm text-muted-foreground">รายได้จากขายยางเก่า</span>
                  <span className="font-medium financial-positive">+58,000 บาท</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tire Performance */}
        <Card className="lg:col-span-3 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-info/10">
                <TrendingUp className="h-5 w-5 text-info" />
              </div>
              ประสิทธิภาพยาง
            </CardTitle>
            <CardDescription>
              อายุเฉลี่ยและ ROI ตามยี่ห้อ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Bridgestone (11R)</span>
                  <span className="text-muted-foreground">18 เดือน</span>
                </div>
                <Progress value={75} className="h-3" />
                <div className="flex justify-between text-xs">
                  <Badge variant="outline" className="tire-status-good">
                    ROI: +15%
                  </Badge>
                  <span className="text-muted-foreground">คุณภาพดีเยี่ยม</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">LingLong (11R)</span>
                  <span className="text-muted-foreground">14 เดือน</span>
                </div>
                <Progress value={58} className="h-3" />
                <div className="flex justify-between text-xs">
                  <Badge variant="outline" className="tire-status-good">
                    ROI: +22%
                  </Badge>
                  <span className="text-muted-foreground">คุ้มค่า</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">ยางรถกระบะ</span>
                  <span className="text-muted-foreground">12 เดือน</span>
                </div>
                <Progress value={48} className="h-3" />
                <div className="flex justify-between text-xs">
                  <Badge variant="outline" className="tire-status-warning">
                    ROI: +8%
                  </Badge>
                  <span className="text-muted-foreground">ปกติ</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Maintenance Alerts */}
        <Card className="lg:col-span-4 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-warning/10">
                <Bell className="h-5 w-5 text-warning" />
              </div>
              การแจ้งเตือนบำรุงรักษา
            </CardTitle>
            <CardDescription>
              งานที่ต้องดำเนินการในระยะใกล้
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {maintenanceReminders.map((reminder) => (
                <div 
                  key={reminder.id} 
                  className={cn(
                    "flex items-center justify-between p-4 rounded-lg border transition-all hover:shadow-soft",
                    reminder.priority === 'high' 
                      ? 'priority-high' 
                      : 'priority-medium'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-full",
                      reminder.priority === 'high' 
                        ? 'bg-destructive/20 text-destructive' 
                        : 'bg-warning/20 text-warning'
                    )}>
                      {reminder.priority === 'high' ? (
                        <AlertCircle className="h-4 w-4" />
                      ) : (
                        <Clock className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{reminder.type}</p>
                      <p className="text-xs text-muted-foreground">{reminder.vehicle}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="text-xs font-medium">{reminder.due}</p>
                    <Badge 
                      variant={reminder.priority === 'high' ? 'destructive' : 'default'}
                      className="text-xs"
                    >
                      {reminder.priority === 'high' ? 'ด่วน' : 'ปกติ'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="lg:col-span-3 shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              การดำเนินการด่วน
            </CardTitle>
            <CardDescription>
              ฟังก์ชันที่ใช้งานบ่อย
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button className="h-auto p-4 flex-col gap-2 shadow-soft hover:shadow-soft-lg transition-all" variant="outline">
                <Eye className="h-5 w-5" />
                <span className="text-xs">เช็คยางรถ</span>
              </Button>
              <Button className="h-auto p-4 flex-col gap-2 shadow-soft hover:shadow-soft-lg transition-all" variant="outline">
                <Plus className="h-5 w-5" />
                <span className="text-xs">เพิ่มยางเข้าคลัง</span>
              </Button>
              <Button className="h-auto p-4 flex-col gap-2 shadow-soft hover:shadow-soft-lg transition-all" variant="outline">
                <Wrench className="h-5 w-5" />
                <span className="text-xs">บันทึกการซ่อม</span>
              </Button>
              <Button className="h-auto p-4 flex-col gap-2 shadow-soft hover:shadow-soft-lg transition-all" variant="outline">
                <BarChart3 className="h-5 w-5" />
                <span className="text-xs">ดูรายงาน</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-muted/50">
              <Calendar className="h-5 w-5 text-muted-foreground" />
            </div>
            กิจกรรมล่าสุด
          </CardTitle>
          <CardDescription>
            บันทึกการทำงานในระบบ 24 ชั่วโมงที่ผ่านมา
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/30 transition-all cursor-pointer border border-transparent hover:border-border"
              >
                <div className={cn("w-3 h-3 rounded-full mt-2 flex-shrink-0", activity.color)} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.details}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper Components
interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "warning";
  icon: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "info";
}

function StatCard({ title, value, change, changeType, icon, variant = "primary" }: StatCardProps) {
  const variantClasses = {
    primary: "bg-primary/5 border-primary/10",
    success: "bg-success/5 border-success/10",
    warning: "bg-warning/5 border-warning/10",
    info: "bg-info/5 border-info/10",
  };

  const iconVariantClasses = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    info: "bg-info/10 text-info",
  };

  return (
    <Card className={cn("shadow-soft border", variantClasses[variant])}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", iconVariantClasses[variant])}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className={cn(
            "text-xs mt-1",
            changeType === "positive" && "financial-positive",
            changeType === "negative" && "financial-negative", 
            changeType === "warning" && "text-warning",
            !changeType && "text-muted-foreground"
          )}>
            {change}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

// Sample Data
const maintenanceReminders = [
  { 
    id: 1, 
    vehicle: 'รถสิบล้อ 001', 
    type: 'เช็คลมยาง', 
    due: 'วันนี้', 
    priority: 'high' as const 
  },
  { 
    id: 2, 
    vehicle: 'รถสิบล้อ 002', 
    type: 'เช็คลมยาง', 
    due: 'พรุ่งนี้', 
    priority: 'high' as const 
  },
  { 
    id: 3, 
    vehicle: 'เทรลเลอร์ 001', 
    type: 'สลับยาง', 
    due: '3 ต.ค. 67', 
    priority: 'medium' as const 
  },
];

const recentActivities = [
  {
    action: 'เปลี่ยนยางรถสิบล้อ 001',
    details: 'เปลี่ยนยางตำแหน่ง L4 จาก LL007 เป็น BR105',
    time: '2 ชั่วโมงที่แล้ว',
    color: 'bg-success'
  },
  {
    action: 'เพิ่มยางเข้าคลัง',
    details: 'ยาง Bridgestone 11R จำนวน 4 เส้น',
    time: '4 ชั่วโมงที่แล้ว',
    color: 'bg-info'
  },
  {
    action: 'บันทึกการซ่อมยาง',
    details: 'ปะยาง LL003 - รถสิบล้อ 002',
    time: '6 ชั่วโมงที่แล้ว',
    color: 'bg-warning'
  },
  {
    action: 'ขายยางเก่า',
    details: 'ขายยาง LingLong 11R จำนวน 2 เส้น - 8,500 บาท',
    time: '1 วันที่แล้ว',
    color: 'bg-primary'
  },
];