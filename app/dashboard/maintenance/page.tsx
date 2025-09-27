// app/dashboard/maintenance/page.tsx

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { 
  Wrench,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Bell,
  Settings,
  FileText,
  DollarSign
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// Types
type MaintenanceStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
type MaintenancePriority = 'NORMAL' | 'URGENT';
type MaintenanceType = 'PRESSURE_CHECK' | 'ROTATION' | 'PATCH' | 'REPLACEMENT' | 'INSPECTION' | 'FLIP';
type ScheduleStatus = 'ACTIVE' | 'INACTIVE';

interface MaintenanceRecord {
  id: string;
  tireSerial: string;
  vehicleName?: string;
  licensePlate?: string;
  tirePosition: string; // L1, L2, R3, คลัง
  maintenanceType: MaintenanceType;
  status: MaintenanceStatus;
  priority: MaintenancePriority;
  scheduledDate: string;
  completedDate?: string;
  assignedTo?: string;
  cost?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface MaintenanceSchedule {
  id: string;
  tireSerial: string;
  vehicleName?: string;
  licensePlate?: string;
  tirePosition: string;
  maintenanceType: MaintenanceType;
  frequency: number; // Days
  lastCheck?: string;
  nextCheck: string;
  reminderDays: number;
  status: ScheduleStatus;
  createdAt: string;
  updatedAt: string;
}

export default function MaintenancePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [priorityFilter, setPriorityFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [isAddRecordDialogOpen, setIsAddRecordDialogOpen] = useState(false);
  const [isAddScheduleDialogOpen, setIsAddScheduleDialogOpen] = useState(false);

  // Filter maintenance records
  const filteredRecords = mockMaintenanceRecords.filter(record => {
    const matchesSearch = record.tireSerial.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (record.vehicleName?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                         (record.licensePlate?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    const matchesStatus = statusFilter === "ALL" || record.status === statusFilter;
    const matchesPriority = priorityFilter === "ALL" || record.priority === priorityFilter;
    const matchesType = typeFilter === "ALL" || record.maintenanceType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesType;
  });

  // Filter maintenance schedules
  const filteredSchedules = mockMaintenanceSchedules.filter(schedule => {
    const matchesSearch = schedule.tireSerial.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (schedule.vehicleName?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
                         (schedule.licensePlate?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    const matchesType = typeFilter === "ALL" || schedule.maintenanceType === typeFilter;
    
    return matchesSearch && matchesType;
  });

  // Statistics
  const stats = {
    totalRecords: mockMaintenanceRecords.length,
    pending: mockMaintenanceRecords.filter(r => r.status === 'PENDING').length,
    inProgress: mockMaintenanceRecords.filter(r => r.status === 'IN_PROGRESS').length,
    completed: mockMaintenanceRecords.filter(r => r.status === 'COMPLETED').length,
    urgent: mockMaintenanceRecords.filter(r => r.priority === 'URGENT').length,
    totalCost: mockMaintenanceRecords.reduce((sum, r) => sum + (r.cost || 0), 0),
    activeSchedules: mockMaintenanceSchedules.filter(s => s.status === 'ACTIVE').length,
  };

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">การบำรุงรักษา</h1>
          <p className="text-muted-foreground">
            จัดการการบำรุงรักษาและกำหนดการตรวจเช็คยาง
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            ส่งออกข้อมูล
          </Button>
          <Button variant="outline" size="sm">
            <FileText className="w-4 h-4 mr-2" />
            รายงาน
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="งานทั้งหมด" 
          value={stats.totalRecords.toString()} 
          icon={<Wrench className="h-4 w-4" />} 
          variant="primary"
        />
        <StatCard 
          title="รอดำเนินการ" 
          value={stats.pending.toString()} 
          icon={<Clock className="h-4 w-4" />} 
          variant="warning"
        />
        <StatCard 
          title="งานด่วน" 
          value={stats.urgent.toString()} 
          icon={<AlertTriangle className="h-4 w-4" />} 
          variant="warning"
        />
        <StatCard 
          title="ค่าใช้จ่าย" 
          value={`฿${stats.totalCost.toLocaleString()}`} 
          icon={<DollarSign className="h-4 w-4" />} 
          variant="info"
        />
      </div>

      {/* Main Content */}
      <Tabs defaultValue="records" className="space-y-6">
        <TabsList className="grid w-fit grid-cols-2">
          <TabsTrigger value="records">บันทึกการบำรุงรักษา</TabsTrigger>
          <TabsTrigger value="schedules">กำหนดการตรวจเช็ค</TabsTrigger>
        </TabsList>

        {/* Maintenance Records Tab */}
        <TabsContent value="records">
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="w-5 h-5" />
                    บันทึกการบำรุงรักษา
                  </CardTitle>
                  <CardDescription>
                    ติดตามและจัดการงานบำรุงรักษายางทั้งหมด
                  </CardDescription>
                </div>
                
                <div className="flex items-center gap-2">
                  <Dialog open={isAddRecordDialogOpen} onOpenChange={setIsAddRecordDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        เพิ่มงาน
                      </Button>
                    </DialogTrigger>
                    <AddMaintenanceDialog 
                      open={isAddRecordDialogOpen}
                      onOpenChange={setIsAddRecordDialogOpen}
                    />
                  </Dialog>
                </div>
              </div>
              
              {/* Search and Filters */}
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ค้นหาซีเรียล, รถ, ป้าย..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="สถานะ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">ทุกสถานะ</SelectItem>
                    <SelectItem value="PENDING">รอดำเนินการ</SelectItem>
                    <SelectItem value="IN_PROGRESS">กำลังดำเนินการ</SelectItem>
                    <SelectItem value="COMPLETED">เสร็จสิ้น</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="ความสำคัญ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">ทั้งหมด</SelectItem>
                    <SelectItem value="NORMAL">ปกติ</SelectItem>
                    <SelectItem value="URGENT">ด่วน</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="ประเภทงาน" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">ทุกประเภท</SelectItem>
                    <SelectItem value="PRESSURE_CHECK">เช็คลมยาง</SelectItem>
                    <SelectItem value="ROTATION">สลับยาง</SelectItem>
                    <SelectItem value="PATCH">ปะยาง</SelectItem>
                    <SelectItem value="REPLACEMENT">เปลี่ยนยาง</SelectItem>
                    <SelectItem value="FLIP">กลับหน้ายาง</SelectItem>
                    <SelectItem value="INSPECTION">ตรวจสอบ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            
            <CardContent>
              <MaintenanceRecordsTable records={filteredRecords} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Maintenance Schedules Tab */}
        <TabsContent value="schedules">
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    กำหนดการตรวจเช็ค
                  </CardTitle>
                  <CardDescription>
                    ตั้งค่าการแจ้งเตือนและกำหนดการตรวจเช็คอัตโนมัติ
                  </CardDescription>
                </div>
                
                <div className="flex items-center gap-2">
                  <Dialog open={isAddScheduleDialogOpen} onOpenChange={setIsAddScheduleDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        เพิ่มตารางเวลา
                      </Button>
                    </DialogTrigger>
                    <AddScheduleDialog 
                      open={isAddScheduleDialogOpen}
                      onOpenChange={setIsAddScheduleDialogOpen}
                    />
                  </Dialog>
                </div>
              </div>
              
              {/* Search and Filters for Schedules */}
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ค้นหาซีเรียล, รถ, ป้าย..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="ประเภทงาน" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">ทุกประเภท</SelectItem>
                    <SelectItem value="PRESSURE_CHECK">เช็คลมยาง</SelectItem>
                    <SelectItem value="ROTATION">สลับยาง</SelectItem>
                    <SelectItem value="INSPECTION">ตรวจสอบ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            
            <CardContent>
              <MaintenanceSchedulesTable schedules={filteredSchedules} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Reusable Components
interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "info";
}

function StatCard({ title, value, icon, variant = "primary" }: StatCardProps) {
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
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={cn("p-2 rounded-lg", iconVariantClasses[variant])}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

// Maintenance Records Table
function MaintenanceRecordsTable({ records }: { records: MaintenanceRecord[] }) {
  const getStatusColor = (status: MaintenanceStatus) => {
    const colors = {
      PENDING: 'tire-status-warning',
      IN_PROGRESS: 'tire-status-new',
      COMPLETED: 'tire-status-good',
    };
    return colors[status];
  };

  const getPriorityColor = (priority: MaintenancePriority) => {
    const colors = {
      NORMAL: 'bg-muted text-muted-foreground',
      URGENT: 'tire-status-critical',
    };
    return colors[priority];
  };

  const getStatusLabel = (status: MaintenanceStatus) => {
    const labels = {
      PENDING: 'รอดำเนินการ',
      IN_PROGRESS: 'กำลังดำเนินการ',
      COMPLETED: 'เสร็จสิ้น',
    };
    return labels[status];
  };

  const getPriorityLabel = (priority: MaintenancePriority) => {
    const labels = {
      NORMAL: 'ปกติ',
      URGENT: 'ด่วน',
    };
    return labels[priority];
  };

  const getMaintenanceTypeLabel = (type: MaintenanceType) => {
    const labels = {
      PRESSURE_CHECK: 'เช็คลมยาง',
      ROTATION: 'สลับยาง',
      PATCH: 'ปะยาง',
      REPLACEMENT: 'เปลี่ยนยาง',
      FLIP: 'กลับหน้ายาง',
      INSPECTION: 'ตรวจสอบ',
    };
    return labels[type];
  };

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Serial ยาง</TableHead>
            <TableHead>รถ/ป้าย</TableHead>
            <TableHead>ตำแหน่ง</TableHead>
            <TableHead>ประเภทงาน</TableHead>
            <TableHead>สถานะ</TableHead>
            <TableHead>ความสำคัญ</TableHead>
            <TableHead>วันที่กำหนด</TableHead>
            <TableHead>ผู้ปฏิบัติงาน</TableHead>
            <TableHead>ค่าใช้จ่าย</TableHead>
            <TableHead className="text-right">จัดการ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id} className="hover:bg-muted/30">
              <TableCell className="font-medium">
                {record.tireSerial}
              </TableCell>
              <TableCell>
                {record.vehicleName ? (
                  <div>
                    <div className="font-medium">{record.vehicleName}</div>
                    <div className="text-sm text-muted-foreground">{record.licensePlate}</div>
                  </div>
                ) : (
                  <span className="text-muted-foreground">คลัง</span>
                )}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="text-xs">
                  {record.tirePosition}
                </Badge>
              </TableCell>
              <TableCell className="text-sm">
                {getMaintenanceTypeLabel(record.maintenanceType)}
              </TableCell>
              <TableCell>
                <Badge className={getStatusColor(record.status)}>
                  {getStatusLabel(record.status)}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getPriorityColor(record.priority)}>
                  {getPriorityLabel(record.priority)}
                </Badge>
              </TableCell>
              <TableCell className="text-sm">
                <div>{new Date(record.scheduledDate).toLocaleDateString('th-TH')}</div>
                {record.completedDate && (
                  <div className="text-xs text-success">
                    เสร็จ: {new Date(record.completedDate).toLocaleDateString('th-TH')}
                  </div>
                )}
              </TableCell>
              <TableCell className="text-sm">
                {record.assignedTo || '-'}
              </TableCell>
              <TableCell className="text-sm">
                {record.cost ? `฿${record.cost.toLocaleString()}` : '-'}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>การจัดการ</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      ดูรายละเอียด
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      แก้ไข
                    </DropdownMenuItem>
                    {record.status === 'PENDING' && (
                      <DropdownMenuItem>
                        <Play className="mr-2 h-4 w-4" />
                        เริ่มงาน
                      </DropdownMenuItem>
                    )}
                    {record.status === 'IN_PROGRESS' && (
                      <DropdownMenuItem>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        ทำเสร็จ
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      ลบ
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {records.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Wrench className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">ไม่พบรายการบำรุงรักษา</p>
          <p className="text-sm">ลองปรับเปลี่ยนตัวกรองหรือเพิ่มงานใหม่</p>
        </div>
      )}
    </div>
  );
}

// Maintenance Schedules Table
function MaintenanceSchedulesTable({ schedules }: { schedules: MaintenanceSchedule[] }) {
  const getMaintenanceTypeLabel = (type: MaintenanceType) => {
    const labels = {
      PRESSURE_CHECK: 'เช็คลมยาง',
      ROTATION: 'สลับยาง',
      PATCH: 'ปะยาง',
      REPLACEMENT: 'เปลี่ยนยาง',
      FLIP: 'กลับหน้ายาง',
      INSPECTION: 'ตรวจสอบ',
    };
    return labels[type];
  };

  const getDaysUntilNext = (nextCheck: string) => {
    const today = new Date();
    const nextDate = new Date(nextCheck);
    const diffTime = nextDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Serial ยาง</TableHead>
            <TableHead>รถ/ป้าย</TableHead>
            <TableHead>ตำแหน่ง</TableHead>
            <TableHead>ประเภทงาน</TableHead>
            <TableHead>ความถี่</TableHead>
            <TableHead>ตรวจล่าสุด</TableHead>
            <TableHead>ครั้งถัดไป</TableHead>
            <TableHead>แจ้งเตือนล่วงหน้า</TableHead>
            <TableHead>สถานะแจ้งเตือน</TableHead>
            <TableHead className="text-right">จัดการ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {schedules.map((schedule) => {
            const daysUntilNext = getDaysUntilNext(schedule.nextCheck);
            const isOverdue = daysUntilNext < 0;
            const isDueSoon = daysUntilNext <= schedule.reminderDays && daysUntilNext >= 0;
            
            return (
              <TableRow key={schedule.id} className="hover:bg-muted/30">
                <TableCell className="font-medium">
                  {schedule.tireSerial}
                </TableCell>
                <TableCell>
                  {schedule.vehicleName ? (
                    <div>
                      <div className="font-medium">{schedule.vehicleName}</div>
                      <div className="text-sm text-muted-foreground">{schedule.licensePlate}</div>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">คลัง</span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {schedule.tirePosition}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm">
                  {getMaintenanceTypeLabel(schedule.maintenanceType)}
                </TableCell>
                <TableCell className="text-sm">
                  ทุก {schedule.frequency} วัน
                </TableCell>
                <TableCell className="text-sm">
                  {schedule.lastCheck ? new Date(schedule.lastCheck).toLocaleDateString('th-TH') : '-'}
                </TableCell>
                <TableCell className="text-sm">
                  <div>{new Date(schedule.nextCheck).toLocaleDateString('th-TH')}</div>
                  {isOverdue && (
                    <Badge variant="destructive" className="text-xs mt-1">
                      เกินกำหนด {Math.abs(daysUntilNext)} วัน
                    </Badge>
                  )}
                  {isDueSoon && (
                    <Badge className="tire-status-warning text-xs mt-1">
                      อีก {daysUntilNext} วัน
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-sm">
                  {schedule.reminderDays} วัน
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={schedule.status === 'ACTIVE'}
                    />
                    <span className="text-sm">
                      {schedule.status === 'ACTIVE' ? 'เปิดใช้งาน' : 'ไม่แจ้งเตือน'}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>การจัดการ</DropdownMenuLabel>
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        ดูรายละเอียด
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        แก้ไข
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {schedules.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">ไม่พบตารางเวลาการตรวจเช็ค</p>
          <p className="text-sm">ลองปรับเปลี่ยนตัวกรองหรือเพิ่มตารางเวลาใหม่</p>
        </div>
      )}
    </div>
  );
}

// Add Maintenance Dialog
function AddMaintenanceDialog({ 
  open, 
  onOpenChange 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>เพิ่มงานบำรุงรักษา</DialogTitle>
        <DialogDescription>
          บันทึกงานบำรุงรักษายางใหม่
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label htmlFor="tire-serial">Serial Number ยาง</Label>
          <Input id="tire-serial" placeholder="เช่น BR001" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="maintenance-type">ประเภทงาน</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="เลือกประเภท" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PRESSURE_CHECK">เช็คลมยาง</SelectItem>
              <SelectItem value="ROTATION">สลับยาง</SelectItem>
              <SelectItem value="PATCH">ปะยาง</SelectItem>
              <SelectItem value="REPLACEMENT">เปลี่ยนยาง</SelectItem>
              <SelectItem value="FLIP">กลับหน้ายาง</SelectItem>
              <SelectItem value="INSPECTION">ตรวจสอบ</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="priority">ความสำคัญ</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="เลือกความสำคัญ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="NORMAL">ปกติ</SelectItem>
              <SelectItem value="URGENT">ด่วน</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="scheduled-date">วันที่กำหนด</Label>
          <Input id="scheduled-date" type="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="assigned-to">ผู้ปฏิบัติงาน</Label>
          <Input id="assigned-to" placeholder="ชื่อช่าง" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="notes">หมายเหตุ</Label>
          <Textarea id="notes" placeholder="รายละเอียดเพิ่มเติม..." />
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>
          ยกเลิก
        </Button>
        <Button onClick={() => onOpenChange(false)}>
          บันทึก
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// Add Schedule Dialog
function AddScheduleDialog({ 
  open, 
  onOpenChange 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>เพิ่มตารางเวลาตรวจเช็ค</DialogTitle>
        <DialogDescription>
          กำหนดการแจ้งเตือนการตรวจเช็คอัตโนมัติ
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label htmlFor="schedule-tire-serial">Serial Number ยาง</Label>
          <Input id="schedule-tire-serial" placeholder="เช่น BR001" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="schedule-maintenance-type">ประเภทการตรวจเช็ค</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="เลือกประเภท" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PRESSURE_CHECK">เช็คลมยาง</SelectItem>
              <SelectItem value="ROTATION">สลับยาง</SelectItem>
              <SelectItem value="INSPECTION">ตรวจสอบทั่วไป</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="frequency">ความถี่ (วัน)</Label>
          <Input id="frequency" type="number" placeholder="14" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="next-check">ครั้งถัดไป</Label>
          <Input id="next-check" type="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="reminder-days">แจ้งเตือนล่วงหน้า (วัน)</Label>
          <Input id="reminder-days" type="number" placeholder="3" />
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="schedule-active" defaultChecked />
          <Label htmlFor="schedule-active">เปิดใช้งานการแจ้งเตือน</Label>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => onOpenChange(false)}>
          ยกเลิก
        </Button>
        <Button onClick={() => onOpenChange(false)}>
          บันทึก
        </Button>
      </DialogFooter>
    </DialogContent>
  );
}

// Mock Data
const mockMaintenanceRecords: MaintenanceRecord[] = [
  {
    id: '1',
    tireSerial: 'BR001',
    vehicleName: 'รถสิบล้อ 001',
    licensePlate: 'กข-1234',
    tirePosition: 'L1',
    maintenanceType: 'PRESSURE_CHECK',
    status: 'PENDING',
    priority: 'URGENT',
    scheduledDate: '2025-09-28',
    assignedTo: 'ช่างสมชาย',
    cost: 0,
    notes: 'เช็คลมยางตามกำหนด ทุก 2 อาทิตย์',
    createdAt: '2025-09-25',
    updatedAt: '2025-09-25',
  },
  {
    id: '2',
    tireSerial: 'LL007',
    vehicleName: 'รถสิบล้อ 001',
    licensePlate: 'กข-1234',
    tirePosition: 'L4',
    maintenanceType: 'REPLACEMENT',
    status: 'IN_PROGRESS',
    priority: 'URGENT',
    scheduledDate: '2025-09-27',
    assignedTo: 'ช่างสมพงษ์',
    cost: 8500,
    notes: 'ยางสึกหรอ ต้องเปลี่ยนด่วน',
    createdAt: '2025-09-20',
    updatedAt: '2025-09-27',
  },
  {
    id: '3',
    tireSerial: 'LL003',
    vehicleName: 'รถสิบล้อ 001',
    licensePlate: 'กข-1234',
    tirePosition: 'L2',
    maintenanceType: 'PATCH',
    status: 'COMPLETED',
    priority: 'NORMAL',
    scheduledDate: '2025-09-18',
    completedDate: '2025-09-18',
    assignedTo: 'ช่างสมชาย',
    cost: 350,
    notes: 'ปะยางรูเล็กจากตะปู',
    createdAt: '2025-09-17',
    updatedAt: '2025-09-18',
  },
  {
    id: '4',
    tireSerial: 'BR105',
    tirePosition: 'คลัง',
    maintenanceType: 'INSPECTION',
    status: 'PENDING',
    priority: 'NORMAL',
    scheduledDate: '2025-09-30',
    assignedTo: 'ช่างสมพงษ์',
    notes: 'ตรวจสอบสภาพยางก่อนจัดส่ง',
    createdAt: '2025-09-25',
    updatedAt: '2025-09-25',
  },
  {
    id: '5',
    tireSerial: 'MC008',
    vehicleName: 'เทรลเลอร์ 001',
    licensePlate: 'กด-9999',
    tirePosition: 'R1',
    maintenanceType: 'ROTATION',
    status: 'COMPLETED',
    priority: 'NORMAL',
    scheduledDate: '2025-09-15',
    completedDate: '2025-09-15',
    assignedTo: 'ช่างสมชาย',
    cost: 800,
    notes: 'สลับยางหน้า-หลังตามกำหนด',
    createdAt: '2025-09-10',
    updatedAt: '2025-09-15',
  },
  {
    id: '6',
    tireSerial: 'TR406',
    vehicleName: 'รถพ่วง 001',
    licensePlate: 'กด-9999',
    tirePosition: 'L4',
    maintenanceType: 'PRESSURE_CHECK',
    status: 'PENDING',
    priority: 'NORMAL',
    scheduledDate: '2025-09-29',
    assignedTo: 'ช่างสมพงษ์',
    notes: 'เช็คลมยางประจำ',
    createdAt: '2025-09-26',
    updatedAt: '2025-09-26',
  },
];

const mockMaintenanceSchedules: MaintenanceSchedule[] = [
  {
    id: '1',
    tireSerial: 'BR001',
    vehicleName: 'รถสิบล้อ 001',
    licensePlate: 'กข-1234',
    tirePosition: 'L1',
    maintenanceType: 'PRESSURE_CHECK',
    frequency: 14,
    lastCheck: '2025-09-14',
    nextCheck: '2025-09-28',
    reminderDays: 3,
    status: 'ACTIVE',
    createdAt: '2025-03-15',
    updatedAt: '2025-09-14',
  },
  {
    id: '2',
    tireSerial: 'LL007',
    vehicleName: 'รถสิบล้อ 001',
    licensePlate: 'กข-1234',
    tirePosition: 'L4',
    maintenanceType: 'INSPECTION',
    frequency: 30,
    lastCheck: '2025-08-27',
    nextCheck: '2025-09-26',
    reminderDays: 3,
    status: 'ACTIVE',
    createdAt: '2025-07-10',
    updatedAt: '2025-08-27',
  },
  {
    id: '3',
    tireSerial: 'MC008',
    vehicleName: 'เทรลเลอร์ 001',
    licensePlate: 'กด-9999',
    tirePosition: 'R1',
    maintenanceType: 'ROTATION',
    frequency: 90,
    lastCheck: '2025-06-15',
    nextCheck: '2025-09-13',
    reminderDays: 7,
    status: 'INACTIVE',
    createdAt: '2025-03-22',
    updatedAt: '2025-06-15',
  },
  {
    id: '4',
    tireSerial: 'TR406',
    vehicleName: 'รถพ่วง 001',
    licensePlate: 'กด-9999',
    tirePosition: 'L4',
    maintenanceType: 'PRESSURE_CHECK',
    frequency: 14,
    lastCheck: '2025-09-15',
    nextCheck: '2025-09-29',
    reminderDays: 2,
    status: 'ACTIVE',
    createdAt: '2025-04-21',
    updatedAt: '2025-09-15',
  },
  {
    id: '5',
    tireSerial: 'BR105',
    tirePosition: 'คลัง',
    maintenanceType: 'INSPECTION',
    frequency: 60,
    nextCheck: '2025-11-15',
    reminderDays: 7,
    status: 'ACTIVE',
    createdAt: '2025-09-15',
    updatedAt: '2025-09-15',
  },
];