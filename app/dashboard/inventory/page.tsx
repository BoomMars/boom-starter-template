// app/dashboard/inventory/page.tsx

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
import { 
  Package,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Clock,
  Archive,
  Truck,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Calendar,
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

// Types based on your schema
type TireStatus = 'NEW' | 'IN_USE' | 'WAREHOUSE' | 'DISPOSED';
type TireCondition = 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' | 'DAMAGED';

interface InventoryTire {
  id: string;
  serialNumber: string;
  brand: string;
  size: string;
  tireType: string;
  status: TireStatus;
  condition: TireCondition;
  purchaseDate: string;
  purchasePrice: number;
  supplier: string;
  totalMileage: number;
  salePrice?: number;
  saleDate?: string;
  currentVehicle?: string;
  installationCost?: number;
  maintenanceCost?: number;
  location?: string;
  notes?: string;
}

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [brandFilter, setBrandFilter] = useState<string>("ALL");
  const [conditionFilter, setConditionFilter] = useState<string>("ALL");
  const [selectedTires, setSelectedTires] = useState<string[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Filter tires based on search and filters
  const filteredTires = mockTires.filter(tire => {
    const matchesSearch = tire.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tire.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tire.size.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || tire.status === statusFilter;
    const matchesBrand = brandFilter === "ALL" || tire.brand === brandFilter;
    const matchesCondition = conditionFilter === "ALL" || tire.condition === conditionFilter;
    
    return matchesSearch && matchesStatus && matchesBrand && matchesCondition;
  });

  // Statistics
  const stats = {
    total: mockTires.length,
    new: mockTires.filter(t => t.status === 'NEW').length,
    inUse: mockTires.filter(t => t.status === 'IN_USE').length,
    warehouse: mockTires.filter(t => t.status === 'WAREHOUSE').length,
    disposed: mockTires.filter(t => t.status === 'DISPOSED').length,
    lowStock: 8, // Tires with stock below threshold
    totalValue: mockTires.reduce((sum, tire) => sum + tire.purchasePrice, 0),
  };

  const getStatusColor = (status: TireStatus) => {
    const colors = {
      NEW: 'tire-status-new',
      IN_USE: 'tire-status-in-use', 
      WAREHOUSE: 'tire-status-warehouse',
      DISPOSED: 'tire-status-disposed',
    };
    return colors[status];
  };

  const getConditionColor = (condition: TireCondition) => {
    const colors = {
      EXCELLENT: 'tire-status-good',
      GOOD: 'tire-status-good',
      FAIR: 'tire-status-warning',
      POOR: 'tire-status-warning',
      DAMAGED: 'tire-status-critical',
    };
    return colors[condition];
  };

  const getStatusLabel = (status: TireStatus) => {
    const labels = {
      NEW: 'ใหม่',
      IN_USE: 'ใช้อยู่',
      WAREHOUSE: 'คลัง',
      DISPOSED: 'หมดสภาพ',
    };
    return labels[status];
  };

  const getConditionLabel = (condition: TireCondition) => {
    const labels = {
      EXCELLENT: 'ดีเยี่ยม',
      GOOD: 'ดี',
      FAIR: 'พอใช้',
      POOR: 'แย่',
      DAMAGED: 'เสียหาย',
    };
    return labels[condition];
  };

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">คลังยาง</h1>
          <p className="text-muted-foreground">
            จัดการยางทั้งหมด {stats.total} เส้น
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            ส่งออกข้อมูล
          </Button>
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            นำเข้าข้อมูล
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                เพิ่มยาง
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>เพิ่มยางเข้าคลัง</DialogTitle>
                <DialogDescription>
                  บันทึกข้อมูลยางใหม่เข้าสู่ระบบ
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="serial">เลขซีเรียล</Label>
                  <Input id="serial" placeholder="เช่น BR001" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="brand">ยี่ห้อ</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกยี่ห้อ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Bridgestone">Bridgestone</SelectItem>
                      <SelectItem value="LingLong">LingLong</SelectItem>
                      <SelectItem value="Michelin">Michelin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="size">ขนาด</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกขนาด" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="11R">11R</SelectItem>
                      <SelectItem value="295/80">295/80</SelectItem>
                      <SelectItem value="900">900</SelectItem>
                      <SelectItem value="1000">1000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="price">ราคาซื้อ (บาท)</Label>
                  <Input id="price" type="number" placeholder="8500" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="supplier">ผู้จำหน่าย</Label>
                  <Input id="supplier" placeholder="ร้านยางประเสริฐ" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  ยกเลิก
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>
                  บันทึก
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="ยางทั้งหมด" 
          value={stats.total.toString()} 
          icon={<Package className="h-4 w-4" />} 
          variant="primary"
        />
        <StatCard 
          title="ยางใช้อยู่" 
          value={stats.inUse.toString()} 
          icon={<Truck className="h-4 w-4" />} 
          variant="success"
        />
        <StatCard 
          title="ยางในคลัง" 
          value={stats.warehouse.toString()} 
          icon={<Archive className="h-4 w-4" />} 
          variant="info"
        />
        <StatCard 
          title="ต้องเปลี่ยนด่วน" 
          value={stats.lowStock.toString()} 
          icon={<AlertTriangle className="h-4 w-4" />} 
          variant="warning"
        />
      </div>

      {/* Main Content */}
      <Tabs defaultValue="all" className="space-y-6">


        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  รายการยาง
                </CardTitle>
                <CardDescription>
                  จัดการและติดตามสถานะยางทั้งหมด
                </CardDescription>
              </div>
              
              {/* Search and Filters */}
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ค้นหาซีเรียล, ยี่ห้อ, ขนาด..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64 pl-8"
                  />
                </div>
                
                <Select value={brandFilter} onValueChange={(value) => setBrandFilter(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="ยี่ห้อ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">ทุกยี่ห้อ</SelectItem>
                    <SelectItem value="Bridgestone">Bridgestone</SelectItem>
                    <SelectItem value="LingLong">LingLong</SelectItem>
                    <SelectItem value="Michelin">Michelin</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={conditionFilter} onValueChange={(value) => setConditionFilter(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="สภาพ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">ทุกสภาพ</SelectItem>
                    <SelectItem value="EXCELLENT">ดีเยี่ยม</SelectItem>
                    <SelectItem value="GOOD">ดี</SelectItem>
                    <SelectItem value="FAIR">พอใช้</SelectItem>
                    <SelectItem value="POOR">แย่</SelectItem>
                    <SelectItem value="DAMAGED">เสียหาย</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <TabsContent value="all" className="mt-0">
              <TireTable tires={filteredTires} />
            </TabsContent>

          </CardContent>
        </Card>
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

function TireTable({ tires }: { tires: InventoryTire[] }) {
  const getStatusColor = (status: TireStatus) => {
    const colors = {
      NEW: 'tire-status-new',
      IN_USE: 'tire-status-in-use', 
      WAREHOUSE: 'tire-status-warehouse',
      DISPOSED: 'tire-status-disposed',
    };
    return colors[status];
  };

  const getConditionColor = (condition: TireCondition) => {
    const colors = {
      EXCELLENT: 'tire-status-good',
      GOOD: 'tire-status-good',
      FAIR: 'tire-status-warning',
      POOR: 'tire-status-warning',
      DAMAGED: 'tire-status-critical',
    };
    return colors[condition];
  };

  const getStatusLabel = (status: TireStatus) => {
    const labels = {
      NEW: 'ใหม่',
      IN_USE: 'ใช้อยู่',
      WAREHOUSE: 'คลัง',
      DISPOSED: 'หมดสภาพ',
    };
    return labels[status];
  };

  const getConditionLabel = (condition: TireCondition) => {
    const labels = {
      EXCELLENT: 'ดีเยี่ยม',
      GOOD: 'ดี',
      FAIR: 'พอใช้',
      POOR: 'แย่',
      DAMAGED: 'เสียหาย',
    };
    return labels[condition];
  };

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <input type="checkbox" className="rounded border border-input" />
            </TableHead>
            <TableHead>ซีเรียล</TableHead>
            <TableHead>ยี่ห้อ/ขนาด</TableHead>
            <TableHead>สถานะ</TableHead>
            <TableHead>สภาพ</TableHead>
            <TableHead>ตำแหน่ง</TableHead>
            <TableHead>วันที่ซื้อ</TableHead>
            <TableHead>ราคา</TableHead>
            <TableHead>การใช้งาน</TableHead>
            <TableHead className="text-right">จัดการ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tires.map((tire) => (
            <TableRow key={tire.id} className="hover:bg-muted/30">
              <TableCell>
                <input type="checkbox" className="rounded border border-input" />
              </TableCell>
              <TableCell className="font-medium">
                {tire.serialNumber}
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{tire.brand}</div>
                  <div className="text-sm text-muted-foreground">{tire.size} • {tire.tireType}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge className={getStatusColor(tire.status)}>
                  {getStatusLabel(tire.status)}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getConditionColor(tire.condition)}>
                  {getConditionLabel(tire.condition)}
                </Badge>
              </TableCell>
              <TableCell>
                {tire.status === 'IN_USE' ? (
                  <div className="text-sm">
                    <div className="font-medium">{tire.currentVehicle}</div>
                    <div className="text-muted-foreground">ตำแหน่ง L1</div>
                  </div>
                ) : (
                  <span className="text-muted-foreground">
                    {tire.location || 'คลัง A-1'}
                  </span>
                )}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {new Date(tire.purchaseDate).toLocaleDateString('th-TH')}
              </TableCell>
              <TableCell className="text-sm">
                ฿{tire.purchasePrice.toLocaleString()}
              </TableCell>
              <TableCell className="text-sm">
                <div>{tire.totalMileage.toLocaleString()} กม.</div>
                {tire.status === 'IN_USE' && (
                  <div className="text-muted-foreground">12 เดือน</div>
                )}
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
                      แก้ไขข้อมูล
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Truck className="mr-2 h-4 w-4" />
                      ติดตั้งยาง
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Archive className="mr-2 h-4 w-4" />
                      ย้ายเข้าคลัง
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      ลบข้อมูล
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {tires.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">ไม่พบข้อมูลยาง</p>
          <p className="text-sm">ลองปรับเปลี่ยนตัวกรองหรือเพิ่มยางใหม่</p>
        </div>
      )}
    </div>
  );
}

// Mock Data
const mockTires: InventoryTire[] = [
  {
    id: '1',
    serialNumber: 'BR001',
    brand: 'Bridgestone',
    size: '11R',
    tireType: 'ยางคู่หน้า',
    status: 'IN_USE',
    condition: 'GOOD',
    purchaseDate: '2024-01-15',
    purchasePrice: 12500,
    supplier: 'ร้านยางประเสริฐ',
    totalMileage: 45000,
    currentVehicle: 'รถสิบล้อ 001',
    installationCost: 500,
    maintenanceCost: 0,
  },
  {
    id: '2',
    serialNumber: 'LL007',
    brand: 'LingLong',
    size: '11R',
    tireType: 'ยางหลัง',
    status: 'WAREHOUSE',
    condition: 'EXCELLENT',
    purchaseDate: '2024-08-20',
    purchasePrice: 8500,
    supplier: 'ห้างยางใหญ่',
    totalMileage: 12000,
    location: 'คลัง A-2',
  },
  {
    id: '3',
    serialNumber: 'BR105',
    brand: 'Bridgestone',
    size: '295/80',
    tireType: 'ยางเทรลเลอร์',
    status: 'NEW',
    condition: 'EXCELLENT',
    purchaseDate: '2024-09-15',
    purchasePrice: 9800,
    supplier: 'บริษัท ยางดี จำกัด',
    totalMileage: 0,
    location: 'คลัง B-1',
  },
  {
    id: '4',
    serialNumber: 'LL003',
    brand: 'LingLong',
    size: '900',
    tireType: 'ยางสิบล้อ',
    status: 'DISPOSED',
    condition: 'DAMAGED',
    purchaseDate: '2023-05-10',
    purchasePrice: 7500,
    supplier: 'ร้านยางประเสริฐ',
    totalMileage: 85000,
    salePrice: 1500,
    saleDate: '2024-09-01',
  },
  {
    id: '5',
    serialNumber: 'MC008',
    brand: 'Michelin',
    size: '11R',
    tireType: 'ยางคู่หน้า',
    status: 'IN_USE',
    condition: 'FAIR',
    purchaseDate: '2023-11-22',
    purchasePrice: 14500,
    supplier: 'มิชลิน ออโต้เซ็นเตอร์',
    totalMileage: 67000,
    currentVehicle: 'เทรลเลอร์ 001',
    installationCost: 600,
    maintenanceCost: 1200,
  },
  {
    id: '6',
    serialNumber: 'BR089',
    brand: 'Bridgestone',
    size: '1000',
    tireType: 'ยางสิบล้อ',
    status: 'WAREHOUSE',
    condition: 'GOOD',
    purchaseDate: '2024-07-05',
    purchasePrice: 11000,
    supplier: 'บริษัท ยางดี จำกัด',
    totalMileage: 23000,
    location: 'คลัง A-3',
  },
  // Add more mock data as needed
];