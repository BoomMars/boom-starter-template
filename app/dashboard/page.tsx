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
    <div className="flex flex-1 flex-col gap-4">
      {/* Welcome Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="รถทั้งหมด" 
          value="40" 
          change="+2 จากเดือนที่แล้ว"
          changeType="positive"
          icon={<Truck className="h-4 w-4" />} 
        />
        <StatCard 
          title="ยางใช้อยู่" 
          value="156" 
          change="สถานะปกติ"
          icon={<CheckCircle className="h-4 w-4" />} 
        />
        <StatCard 
          title="ยางในคลัง" 
          value="24" 
          change="-6 จากสัปดาห์ที่แล้ว"
          changeType="negative"
          icon={<Package className="h-4 w-4" />} 
        />
        <StatCard 
          title="ต้องเปลี่ยนด่วน" 
          value="8" 
          change="จำเป็นต้องดำเนินการ"
          changeType="warning"
          icon={<AlertTriangle className="h-4 w-4" />} 
        />
      </div>

      {/* Main Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Financial Overview */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              สรุปการเงิน - เดือนกันยายน 2024
            </CardTitle>
            <CardDescription>
              รายรับ-รายจ่ายของระบบการจัดการยาง
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Summary Cards */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">รายจ่าย</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-red-600">-260,400</span>
                    <span className="text-sm text-muted-foreground">บาท</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-red-600">
                    <ArrowUpRight className="h-3 w-3" />
                    <span>+12% จากเดือนที่แล้ว</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">รายรับ</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-green-600">+58,000</span>
                    <span className="text-sm text-muted-foreground">บาท</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <ArrowUpRight className="h-3 w-3" />
                    <span>+8% จากเดือนที่แล้ว</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">ยอดสุทธิ</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-red-600">-202,400</span>
                    <span className="text-sm text-muted-foreground">บาท</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-red-600">
                    <ArrowDownRight className="h-3 w-3" />
                    <span>เพิ่มขึ้นจากเดือนที่แล้ว</span>
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-3 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">ค่าซื้อยางใหม่</span>
                  <span className="font-medium text-red-600">-245,000 บาท</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">ค่าซ่อมบำรุง</span>
                  <span className="font-medium text-red-600">-15,400 บาท</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">รายได้จากขายยางเก่า</span>
                  <span className="font-medium text-green-600">+58,000 บาท</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tire Performance */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              ประสิทธิภาพยาง
            </CardTitle>
            <CardDescription>
              อายุเฉลี่ยและ ROI ตามยี่ห้อ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Bridgestone (11R)</span>
                  <span className="text-muted-foreground">18 เดือน</span>
                </div>
                <Progress value={75} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>ROI: +15%</span>
                  <span>คุณภาพดีเยี่ยม</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">LingLong (11R)</span>
                  <span className="text-muted-foreground">14 เดือน</span>
                </div>
                <Progress value={58} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>ROI: +22%</span>
                  <span>คุ้มค่า</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">ยางรถกระบะ</span>
                  <span className="text-muted-foreground">12 เดือน</span>
                </div>
                <Progress value={48} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>ROI: +8%</span>
                  <span>ปกติ</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Maintenance Alerts */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-orange-600" />
              การแจ้งเตือนบำรุงรักษา
            </CardTitle>
            <CardDescription>
              งานที่ต้องดำเนินการในระยะใกล้
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {maintenanceReminders.map((reminder) => (
                <div 
                  key={reminder.id} 
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg border",
                    reminder.priority === 'high' 
                      ? 'bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800' 
                      : 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-full",
                      reminder.priority === 'high' 
                        ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400' 
                        : 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-400'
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
                  <div className="text-right space-y-1">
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
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              การดำเนินการด่วน
            </CardTitle>
            <CardDescription>
              ฟังก์ชันที่ใช้งานบ่อย
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Eye className="h-5 w-5" />
                <span className="text-xs">เช็คยางรถ</span>
              </Button>
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Plus className="h-5 w-5" />
                <span className="text-xs">เพิ่มยางเข้าคลัง</span>
              </Button>
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <Wrench className="h-5 w-5" />
                <span className="text-xs">บันทึกการซ่อม</span>
              </Button>
              <Button className="h-auto p-4 flex-col gap-2" variant="outline">
                <BarChart3 className="h-5 w-5" />
                <span className="text-xs">ดูรายงาน</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-gray-600" />
            กิจกรรมล่าสุด
          </CardTitle>
          <CardDescription>
            บันทึกการทำงานในระบบ 24 ชั่วโมงที่ผ่านมา
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className={cn("w-2 h-2 rounded-full mt-2", activity.color)} />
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
}

function StatCard({ title, value, change, changeType, icon }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className={cn(
            "text-xs",
            changeType === "positive" && "text-green-600",
            changeType === "negative" && "text-red-600", 
            changeType === "warning" && "text-orange-600",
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
    color: 'bg-green-500'
  },
  {
    action: 'เพิ่มยางเข้าคลัง',
    details: 'ยาง Bridgestone 11R จำนวน 4 เส้น',
    time: '4 ชั่วโมงที่แล้ว',
    color: 'bg-blue-500'
  },
  {
    action: 'บันทึกการซ่อมยาง',
    details: 'ปะยาง LL003 - รถสิบล้อ 002',
    time: '6 ชั่วโมงที่แล้ว',
    color: 'bg-yellow-500'
  },
  {
    action: 'ขายยางเก่า',
    details: 'ขายยาง LingLong 11R จำนวน 2 เส้น - 8,500 บาท',
    time: '1 วันที่แล้ว',
    color: 'bg-purple-500'
  },
];