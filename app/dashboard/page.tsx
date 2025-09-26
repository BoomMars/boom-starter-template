// app/dashboard/page.tsx

"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  BarChart3
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">ภาพรวมระบบ</h2>
        <p className="text-gray-600">สถิติและข้อมูลสำคัญของการจัดการยาง</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="จำนวนรถทั้งหมด" 
          value="40" 
          icon={<Truck className="w-6 h-6" />} 
          color="blue" 
        />
        <StatCard 
          title="ยางที่ใช้อยู่" 
          value="156" 
          icon={<CheckCircle className="w-6 h-6" />} 
          color="green" 
        />
        <StatCard 
          title="ยางในคลัง" 
          value="24" 
          icon={<Package className="w-6 h-6" />} 
          color="blue" 
        />
        <StatCard 
          title="ต้องเปลี่ยนด่วน" 
          value="8" 
          icon={<AlertTriangle className="w-6 h-6" />} 
          color="red" 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Maintenance Reminders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-orange-600" />
              การแจ้งเตือนบำรุงรักษา
            </CardTitle>
            <CardDescription>
              งานที่ต้องดำเนินการในระยะใกล้
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {maintenanceReminders.map(reminder => (
                <div key={reminder.id} className={`flex items-center justify-between p-4 rounded-lg border ${
                  reminder.priority === 'high' ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <Clock className={`w-5 h-5 ${
                      reminder.priority === 'high' ? 'text-red-600' : 'text-yellow-600'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-900">{reminder.type}</p>
                      <p className="text-sm text-gray-600">{reminder.vehicle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">ครบกำหนด: {reminder.due}</p>
                    <Badge className={reminder.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}>
                      {reminder.priority === 'high' ? 'ด่วน' : 'ปกติ'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Financial Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              สรุปการเงิน - เดือนนี้
            </CardTitle>
            <CardDescription>
              รายรับ-รายจ่ายทางการเงิน
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ค่าซื้อยางใหม่:</span>
                <span className="font-semibold text-red-600">-245,000 บาท</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ค่าซ่อมยาง:</span>
                <span className="font-semibold text-red-600">-15,400 บาท</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">รายได้จากขายยางเก่า:</span>
                <span className="font-semibold text-green-600">+58,000 บาท</span>
              </div>
              <hr className="my-3" />
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">ยอดรวม:</span>
                <span className="font-bold text-lg text-red-600">-202,400 บาท</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & ROI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-600" />
              การดำเนินการด่วน
            </CardTitle>
            <CardDescription>
              ฟังก์ชันที่ใช้บ่อยสำหรับการจัดการ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button className="h-auto p-4 flex-col gap-2">
                <Truck className="w-5 h-5" />
                <span className="text-sm">เช็คยางรถ</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                <Package className="w-5 h-5" />
                <span className="text-sm">เพิ่มยางเข้าคลัง</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                <Wrench className="w-5 h-5" />
                <span className="text-sm">บันทึกการซ่อม</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex-col gap-2">
                <BarChart3 className="w-5 h-5" />
                <span className="text-sm">ดูรายงาน</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ROI per Brand */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              อายุเฉลี่ยยางตามยี่ห้อ
            </CardTitle>
            <CardDescription>
              ประสิทธิภาพการใช้งานยางแต่ละยี่ห้อ
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Bridgestone (11R)</span>
                  <span className="text-sm text-gray-600">18 เดือน</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full transition-all duration-500" style={{width: '75%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">LingLong (11R)</span>
                  <span className="text-sm text-gray-600">14 เดือน</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-600 h-3 rounded-full transition-all duration-500" style={{width: '58%'}}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-600" />
            กิจกรรมล่าสุด
          </CardTitle>
          <CardDescription>
            บันทึกการทำงานในระบบ 24 ชั่วโมงที่ผ่านมา
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 ${activity.color}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-600">{activity.details}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper Components and Data
interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "yellow" | "red";
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  const colors = {
    blue: "bg-blue-50 border-blue-200 text-blue-600",
    green: "bg-green-50 border-green-200 text-green-600",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-600",
    red: "bg-red-50 border-red-200 text-red-600",
  };

  return (
    <Card className={`${colors[color]} border`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium opacity-80">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          <div className={`p-3 rounded-lg ${colors[color]}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Sample Data
const maintenanceReminders = [
  { id: 1, vehicle: 'รถสิบล้อ 001', type: 'เช็คลมยาง', due: '2024-09-28', priority: 'high' as const },
  { id: 2, vehicle: 'รถสิบล้อ 002', type: 'เช็คลมยาง', due: '2024-09-29', priority: 'high' as const },
  { id: 3, vehicle: 'เทรลเลอร์ 001', type: 'สลับยาง', due: '2024-10-01', priority: 'medium' as const },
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