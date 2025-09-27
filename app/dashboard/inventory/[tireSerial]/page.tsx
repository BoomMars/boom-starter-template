// app/dashboard/inventory/[tireSerial]/page.tsx

"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ArrowLeft,
  Edit,
  Trash2,
  Truck,
  Package,
  MapPin,
  DollarSign,
  Calendar,
  Clock,
  FileText,
  History,
  AlertTriangle,
  CheckCircle,
  RotateCcw,
  Wrench,
  Eye,
  Download,
  QrCode,
  Tag,
  TrendingUp,
  TrendingDown,
  Activity,
  Upload,
  Maximize2
} from "lucide-react";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// Enhanced Tire Types with comprehensive data
interface TireDetailData {
  id: string;
  serialNumber: string;
  brand: string;
  size: string;
  tireType: string;
  pattern: string;
  
  // Status & Condition
  status: 'NEW' | 'IN_USE' | 'WAREHOUSE' | 'DISPOSED';
  condition: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' | 'DAMAGED';
  
  // Purchase Information
  purchaseDate: string;
  purchasePrice: number;
  supplierId: string;
  supplierName: string;
  supplierContact: string;
  purchasedBy: string;
  invoiceNumber: string;
  
  // Location & Installation
  currentLocation: string;
  warehouseSection: string;
  currentVehicle?: {
    id: string;
    name: string;
    licensePlate: string;
    position: string;
  };
  
  // Usage & Performance
  totalMileage: number;
  installDate?: string;
  installationCost?: number;
  totalMaintenanceCost: number;
  
  // Sale Information (if sold)
  salePrice?: number;
  saleDate?: string;
  soldTo?: string;
  
  // Technical Specifications
  specifications: {
    loadIndex: string;
    speedRating: string;
    constructionType: string; // Radial, Bias
    sidewallType: string;
    treadDepthNew: number;
    currentTreadDepth?: number;
    maxPressure: number;
    weight: number;
    dotCode: string;
    manufactureDate: string;
  };
  
  // Maintenance History
  maintenanceHistory: MaintenanceRecord[];
  
  // Images & Documents
  images: string[];
  documents: Document[];
  
  // Analytics
  analytics: {
    costPerKm: number;
    projectedLifespan: number;
    performanceRating: 'EXCELLENT' | 'GOOD' | 'AVERAGE' | 'POOR';
    replacementRecommendation: 'IMMEDIATE' | 'SOON' | 'MONITOR' | 'GOOD';
  };
  
  // Timestamps
  createdAt: string;
  updatedAt: string;
  lastInspectionDate?: string;
  notes?: string;
}

interface MaintenanceRecord {
  id: string;
  type: 'PRESSURE_CHECK' | 'ROTATION' | 'PATCH' | 'REPLACEMENT' | 'INSPECTION' | 'FLIP' | 'BALANCING' | 'ALIGNMENT';
  date: string;
  performedBy: string;
  cost: number;
  mileage?: number;
  notes: string;
  vehicleId?: string;
  vehicleName?: string;
  beforeCondition?: string;
  afterCondition?: string;
  treadDepthBefore?: number;
  treadDepthAfter?: number;
  pressureBefore?: number;
  pressureAfter?: number;
}

interface Document {
  id: string;
  name: string;
  type: 'INVOICE' | 'WARRANTY' | 'INSPECTION_REPORT' | 'PHOTO' | 'CERTIFICATE';
  url: string;
  uploadDate: string;
  size: number;
}

export default function TireDetailPage() {
  const params = useParams();
  const router = useRouter();
  const tireSerial = params.tireSerial as string;
  
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState<Partial<TireDetailData>>({});
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Mock tire data - in real app, fetch from API based on tireSerial
  const tireData: TireDetailData = {
    id: 'tire-001',
    serialNumber: tireSerial || 'BR001',
    brand: 'Bridgestone',
    size: '11R22.5',
    tireType: 'ยางคู่หน้า',
    pattern: 'R184',
    
    status: 'IN_USE',
    condition: 'GOOD',
    
    purchaseDate: '2024-03-15',
    purchasePrice: 12500,
    supplierId: 'sup-001',
    supplierName: 'ร้านยางประเสริฐ',
    supplierContact: '081-234-5678',
    purchasedBy: 'คุณสมชาย ใจดี',
    invoiceNumber: 'INV-2024-0315-001',
    
    currentLocation: 'รถสิบล้อ 001',
    warehouseSection: 'A-1',
    currentVehicle: {
      id: 'truck-001',
      name: 'รถสิบล้อ 001',
      licensePlate: 'กข-1234',
      position: 'L1'
    },
    
    totalMileage: 15000,
    installDate: '2024-03-16',
    installationCost: 500,
    totalMaintenanceCost: 350,
    
    specifications: {
      loadIndex: '146',
      speedRating: 'L',
      constructionType: 'Radial',
      sidewallType: 'Steel Belted',
      treadDepthNew: 13.5,
      currentTreadDepth: 11.2,
      maxPressure: 120,
      weight: 65.5,
      dotCode: 'DOT JNYB VOR2 0624',
      manufactureDate: '2024-02-15'
    },
    
    maintenanceHistory: [
      {
        id: 'maint-001',
        type: 'PRESSURE_CHECK',
        date: '2024-09-20',
        performedBy: 'ช่างสมชาย',
        cost: 0,
        mileage: 15000,
        notes: 'เช็คลมยาง - ปกติ 120 PSI',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001',
        pressureBefore: 115,
        pressureAfter: 120
      },
      {
        id: 'maint-002',
        type: 'ROTATION',
        date: '2024-08-15',
        performedBy: 'ช่างสมชาย',
        cost: 200,
        mileage: 12000,
        notes: 'สลับจาก R1 เพื่อการสึกหรอที่เท่ากัน',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001',
        beforeCondition: 'R1',
        afterCondition: 'L1'
      },
      {
        id: 'maint-003',
        type: 'INSPECTION',
        date: '2024-09-01',
        performedBy: 'ช่างสมพงษ์',
        cost: 0,
        mileage: 14500,
        notes: 'ตรวจสอบรอยแตก สภาพดี',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001',
        treadDepthBefore: 11.8,
        treadDepthAfter: 11.2
      },
      {
        id: 'maint-004',
        type: 'BALANCING',
        date: '2024-07-10',
        performedBy: 'ช่างมานะ',
        cost: 150,
        mileage: 8000,
        notes: 'ปรับสมดุลยางหลังติดตั้ง',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001'
      }
    ],
    
    // Updated images with real paths from your public folder
    images: [
      '/tire-pic-1.jpg',
      '/tire-pic-2.png', 
      '/tire-pic-3.jpg'
    ],
    
    documents: [
      {
        id: 'doc-001',
        name: 'ใบกำกับภาษี INV-2024-0315-001',
        type: 'INVOICE',
        url: '/documents/invoice-001.pdf',
        uploadDate: '2024-03-15',
        size: 1024000
      },
      {
        id: 'doc-002',
        name: 'รายงานการตรวจสอบ ก.ย. 2024',
        type: 'INSPECTION_REPORT',
        url: '/documents/inspection-001.pdf',
        uploadDate: '2024-09-01',
        size: 512000
      }
    ],
    
    analytics: {
      costPerKm: 0.83,
      projectedLifespan: 80000,
      performanceRating: 'GOOD',
      replacementRecommendation: 'MONITOR'
    },
    
    createdAt: '2024-03-15',
    updatedAt: '2024-09-20',
    lastInspectionDate: '2024-09-01',
    notes: 'ยางคุณภาพดี ติดตั้งในตำแหน่งหน้าซ้าย ใช้งานปกติ'
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditedData(tireData);
  };

  const handleSave = () => {
    // In real app, save to API
    console.log('Saving tire data:', editedData);
    setIsEditing(false);
  };

  const handleDelete = () => {
    // In real app, delete via API
    console.log('Deleting tire:', tireData.id);
    router.push('/dashboard/inventory');
  };

  const getStatusColor = (status: string) => {
    const colors = {
      NEW: 'tire-status-new',
      IN_USE: 'tire-status-in-use',
      WAREHOUSE: 'tire-status-warehouse',
      DISPOSED: 'tire-status-disposed'
    };
    return colors[status as keyof typeof colors] || '';
  };

  const getConditionColor = (condition: string) => {
    const colors = {
      EXCELLENT: 'tire-status-good',
      GOOD: 'tire-status-good',
      FAIR: 'tire-status-warning',
      POOR: 'tire-status-warning',
      DAMAGED: 'tire-status-critical'
    };
    return colors[condition as keyof typeof colors] || '';
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      NEW: 'ใหม่',
      IN_USE: 'ใช้อยู่',
      WAREHOUSE: 'คลัง',
      DISPOSED: 'หมดสภาพ'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const getConditionLabel = (condition: string) => {
    const labels = {
      EXCELLENT: 'ดีเยี่ยม',
      GOOD: 'ดี',
      FAIR: 'พอใช้',
      POOR: 'แย่',
      DAMAGED: 'เสียหาย'
    };
    return labels[condition as keyof typeof labels] || condition;
  };

  const getMaintenanceTypeLabel = (type: string) => {
    const labels = {
      PRESSURE_CHECK: 'เช็คลมยาง',
      ROTATION: 'สลับยาง',
      PATCH: 'ปะยาง',
      REPLACEMENT: 'เปลี่ยนยาง',
      INSPECTION: 'ตรวจสอบ',
      FLIP: 'กลับหน้ายาง',
      BALANCING: 'ปรับสมดุล',
      ALIGNMENT: 'ปรับแนวล้อ'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getPerformanceIcon = (rating: string) => {
    switch (rating) {
      case 'EXCELLENT':
        return <TrendingUp className="w-4 h-4 text-success" />;
      case 'GOOD':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'AVERAGE':
        return <Activity className="w-4 h-4 text-warning" />;
      case 'POOR':
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const treadWearPercentage = tireData.specifications.currentTreadDepth 
    ? ((tireData.specifications.currentTreadDepth / tireData.specifications.treadDepthNew) * 100)
    : 100;

  const projectedKmRemaining = tireData.analytics.projectedLifespan - tireData.totalMileage;

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            ย้อนกลับ
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              ยาง {tireData.serialNumber}
            </h1>
            <p className="text-muted-foreground">
              {tireData.brand} {tireData.size} • {tireData.tireType}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <QrCode className="w-4 h-4 mr-2" />
            QR Code
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Edit className="w-4 h-4 mr-2" />
                จัดการ
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>การจัดการ</DropdownMenuLabel>
              <DropdownMenuItem onClick={handleEdit}>
                <Edit className="mr-2 h-4 w-4" />
                แก้ไขข้อมูล
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Truck className="mr-2 h-4 w-4" />
                ติดตั้งยาง
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Package className="mr-2 h-4 w-4" />
                ย้ายเข้าคลัง
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                ลบข้อมูล
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Status Overview Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">สถานะ</p>
                <Badge className={cn("mt-1", getStatusColor(tireData.status))}>
                  {getStatusLabel(tireData.status)}
                </Badge>
              </div>
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">สภาพ</p>
                <Badge variant="outline" className={cn("mt-1", getConditionColor(tireData.condition))}>
                  {getConditionLabel(tireData.condition)}
                </Badge>
              </div>
              <Eye className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">ระยะทาง</p>
                <p className="text-2xl font-bold">{tireData.totalMileage.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">กิโลเมตร</p>
              </div>
              <Activity className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">ต้นทุน/กม.</p>
                <p className="text-2xl font-bold">฿{tireData.analytics.costPerKm.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">บาทต่อกิโลเมตร</p>
              </div>
              <DollarSign className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">ภาพรวม</TabsTrigger>
          <TabsTrigger value="specifications">ข้อมูลเทคนิค</TabsTrigger>
          <TabsTrigger value="maintenance">การบำรุงรักษา</TabsTrigger>
          <TabsTrigger value="financial">การเงิน</TabsTrigger>
          <TabsTrigger value="documents">เอกสาร</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Basic Information */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="w-5 h-5" />
                  ข้อมูลพื้นฐาน
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="serial">เลขซีเรียล</Label>
                      <Input 
                        id="serial" 
                        value={editedData.serialNumber || ''} 
                        onChange={(e) => setEditedData({...editedData, serialNumber: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="brand">ยี่ห้อ</Label>
                      <Input 
                        id="brand" 
                        value={editedData.brand || ''} 
                        onChange={(e) => setEditedData({...editedData, brand: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="size">ขนาด</Label>
                      <Input 
                        id="size" 
                        value={editedData.size || ''} 
                        onChange={(e) => setEditedData({...editedData, size: e.target.value})}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSave}>บันทึก</Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>ยกเลิก</Button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">เลขซีเรียล:</span>
                      <div className="font-semibold">{tireData.serialNumber}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ยี่ห้อ:</span>
                      <div className="font-semibold">{tireData.brand}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ขนาด:</span>
                      <div className="font-semibold">{tireData.size}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ประเภท:</span>
                      <div className="font-semibold">{tireData.tireType}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">รูปแบบดอก:</span>
                      <div className="font-semibold">{tireData.pattern}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">DOT Code:</span>
                      <div className="font-semibold font-mono text-xs">{tireData.specifications.dotCode}</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Current Location */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  ตำแหน่งปัจจุบัน
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tireData.currentVehicle ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-success/5 rounded-lg border border-success/20">
                      <Truck className="w-5 h-5 text-success" />
                      <div>
                        <div className="font-semibold">{tireData.currentVehicle.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {tireData.currentVehicle.licensePlate} • ตำแหน่ง {tireData.currentVehicle.position}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <div>ติดตั้งเมื่อ: {new Date(tireData.installDate!).toLocaleDateString('th-TH')}</div>
                      <div>ระยะทางนับตั้งแต่ติดตั้ง: {tireData.totalMileage.toLocaleString()} กม.</div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-info/5 rounded-lg border border-info/20">
                      <Package className="w-5 h-5 text-info" />
                      <div>
                        <div className="font-semibold">คลังสินค้า</div>
                        <div className="text-sm text-muted-foreground">
                          {tireData.currentLocation} • เซกชัน {tireData.warehouseSection}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Performance Analytics */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  การวิเคราะห์ประสิทธิภาพ
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">คะแนนประสิทธิภาพ</span>
                    <div className="flex items-center gap-2">
                      {getPerformanceIcon(tireData.analytics.performanceRating)}
                      <span className="font-semibold">{tireData.analytics.performanceRating}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">การสึกหรอดอกยาง</span>
                      <span className="font-semibold">{treadWearPercentage.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={cn(
                          "h-2 rounded-full transition-all",
                          treadWearPercentage > 70 ? "bg-success" :
                          treadWearPercentage > 40 ? "bg-warning" : "bg-destructive"
                        )}
                        style={{ width: `${treadWearPercentage}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      ความลึกปัจจุบัน: {tireData.specifications.currentTreadDepth} มม. 
                      จากความลึกเดิม: {tireData.specifications.treadDepthNew} มม.
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">อายุการใช้งานคาดการณ์</span>
                    <span className="font-semibold">{tireData.analytics.projectedLifespan.toLocaleString()} กม.</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">ระยะทางที่เหลือ</span>
                    <span className={cn(
                      "font-semibold",
                      projectedKmRemaining > 20000 ? "text-success" :
                      projectedKmRemaining > 5000 ? "text-warning" : "text-destructive"
                    )}>
                      {projectedKmRemaining.toLocaleString()} กม.
                    </span>
                  </div>
                </div>

                {tireData.analytics.replacementRecommendation === 'IMMEDIATE' && (
                  <Alert className="border-destructive/50 bg-destructive/5">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                    <AlertDescription className="text-destructive">
                      <strong>แนะนำเปลี่ยนทันที!</strong> ยางมีสภาพไม่ปลอดภัยต่อการใช้งาน
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  กิจกรรมล่าสุด
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tireData.maintenanceHistory.slice(0, 3).map((record) => (
                    <div key={record.id} className="flex items-start gap-3 pb-3 border-b border-border/50 last:border-0 last:pb-0">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {getMaintenanceTypeLabel(record.type)}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(record.date).toLocaleDateString('th-TH')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{record.notes}</p>
                        <div className="text-xs text-muted-foreground mt-1">
                          โดย {record.performedBy}
                          {record.cost > 0 && ` • ฿${record.cost.toLocaleString()}`}
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <History className="w-4 h-4 mr-2" />
                    ดูประวัติทั้งหมด
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Technical Specifications Tab */}
        <TabsContent value="specifications">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>ข้อมูลทางเทคนิค</CardTitle>
              <CardDescription>
                ข้อมูลจำเพาะทางเทคนิคและคุณสมบัติของยาง
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="font-semibold">ข้อมูลพื้นฐาน</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">ดัชนีน้ำหนัก:</span>
                      <div className="font-semibold">{tireData.specifications.loadIndex}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ดัชนีความเร็ว:</span>
                      <div className="font-semibold">{tireData.specifications.speedRating}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">โครงสร้าง:</span>
                      <div className="font-semibold">{tireData.specifications.constructionType}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ประเภทข้างยาง:</span>
                      <div className="font-semibold">{tireData.specifications.sidewallType}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">น้ำหนัก:</span>
                      <div className="font-semibold">{tireData.specifications.weight} กก.</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">ความดันสูงสุด:</span>
                      <div className="font-semibold">{tireData.specifications.maxPressure} PSI</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">ข้อมูลการผลิต</h3>
                  <div className="grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">รหัส DOT:</span>
                      <div className="font-semibold font-mono">{tireData.specifications.dotCode}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">วันที่ผลิต:</span>
                      <div className="font-semibold">
                        {new Date(tireData.specifications.manufactureDate).toLocaleDateString('th-TH')}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">ความลึกดอกยาง</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>ความลึกเดิม:</span>
                        <span className="font-semibold">{tireData.specifications.treadDepthNew} มม.</span>
                      </div>
                      {tireData.specifications.currentTreadDepth && (
                        <div className="flex justify-between text-sm">
                          <span>ความลึกปัจจุบัน:</span>
                          <span className="font-semibold">{tireData.specifications.currentTreadDepth} มม.</span>
                        </div>
                      )}
                      <div className="w-full bg-muted rounded-full h-3">
                        <div 
                          className="h-3 rounded-full bg-gradient-to-r from-destructive via-warning to-success"
                          style={{ width: `${treadWearPercentage}%` }}
                        />
                      </div>
                      <div className="text-xs text-muted-foreground">
                        สึกหรอแล้ว {(100 - treadWearPercentage).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Maintenance History Tab */}
        <TabsContent value="maintenance">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                ประวัติการบำรุงรักษา
              </CardTitle>
              <CardDescription>
                บันทึกการบำรุงรักษาและการดูแลยางทั้งหมด
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>วันที่</TableHead>
                      <TableHead>ประเภท</TableHead>
                      <TableHead>ผู้ปฏิบัติงาน</TableHead>
                      <TableHead>ระยะทาง</TableHead>
                      <TableHead>ค่าใช้จ่าย</TableHead>
                      <TableHead>หมายเหตุ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tireData.maintenanceHistory.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="text-sm">
                          {new Date(record.date).toLocaleDateString('th-TH')}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {getMaintenanceTypeLabel(record.type)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{record.performedBy}</TableCell>
                        <TableCell className="text-sm">
                          {record.mileage ? `${record.mileage.toLocaleString()} กม.` : '-'}
                        </TableCell>
                        <TableCell className="text-sm">
                          {record.cost > 0 ? (
                            <span className="text-warning font-medium">
                              ฿{record.cost.toLocaleString()}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">ฟรี</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-[300px]">
                          {record.notes}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Maintenance Summary */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="text-sm text-muted-foreground">การบำรุงรักษาทั้งหมด</div>
                  <div className="text-2xl font-bold">{tireData.maintenanceHistory.length}</div>
                  <div className="text-xs text-muted-foreground">ครั้ง</div>
                </div>
                <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
                  <div className="text-sm text-muted-foreground">ค่าใช้จ่ายรวม</div>
                  <div className="text-2xl font-bold text-warning">
                    ฿{tireData.totalMaintenanceCost.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">บาท</div>
                </div>
                <div className="p-4 bg-info/5 rounded-lg border border-info/20">
                  <div className="text-sm text-muted-foreground">การตรวจสอบล่าสุด</div>
                  <div className="text-lg font-bold text-info">
                    {new Date(tireData.lastInspectionDate!).toLocaleDateString('th-TH')}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {Math.floor((new Date().getTime() - new Date(tireData.lastInspectionDate!).getTime()) / (1000 * 60 * 60 * 24))} วันที่แล้ว
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financial Tab */}
        <TabsContent value="financial">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  ข้อมูลการเงิน
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">ราคาซื้อ:</span>
                    <div className="text-lg font-bold text-primary">
                      ฿{tireData.purchasePrice.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">ค่าติดตั้ง:</span>
                    <div className="text-lg font-bold">
                      ฿{tireData.installationCost?.toLocaleString() || '0'}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">ค่าบำรุงรักษา:</span>
                    <div className="text-lg font-bold text-warning">
                      ฿{tireData.totalMaintenanceCost.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">ต้นทุนรวม:</span>
                    <div className="text-lg font-bold">
                      ฿{(tireData.purchasePrice + (tireData.installationCost || 0) + tireData.totalMaintenanceCost).toLocaleString()}
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">การวิเคราะห์ต้นทุน</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">ต้นทุนต่อกิโลเมตร:</span>
                      <div className="font-bold">฿{tireData.analytics.costPerKm.toFixed(2)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">อัตราผลตอบแทน:</span>
                      <div className="font-bold text-success">
                        {((tireData.totalMileage / tireData.analytics.projectedLifespan) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>

                {tireData.salePrice && (
                  <>
                    <Separator />
                    <div className="space-y-3">
                      <h4 className="font-medium">ข้อมูลการขาย</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">ราคาขาย:</span>
                          <div className="text-lg font-bold text-success">
                            ฿{tireData.salePrice.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">วันที่ขาย:</span>
                          <div className="font-semibold">
                            {new Date(tireData.saleDate!).toLocaleDateString('th-TH')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>ข้อมูลการซื้อ</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="text-muted-foreground">ผู้จำหน่าย:</span>
                    <div className="font-semibold">{tireData.supplierName}</div>
                    <div className="text-xs text-muted-foreground">{tireData.supplierContact}</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">ผู้ซื้อ:</span>
                    <div className="font-semibold">{tireData.purchasedBy}</div>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">วันที่ซื้อ:</span>
                    <div className="font-semibold">
                      {new Date(tireData.purchaseDate).toLocaleDateString('th-TH')}
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="text-muted-foreground">เลขที่ใบกำกับ:</span>
                    <div className="font-semibold font-mono text-xs">{tireData.invoiceNumber}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                เอกสารและไฟล์แนบ
              </CardTitle>
              <CardDescription>
                เอกสารที่เกี่ยวข้องกับยางนี้
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Upload Area */}
              <div className="border-2 border-dashed border-border rounded-lg p-6 mb-6 text-center">
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">อัพโหลดเอกสาร</h3>
                <p className="text-muted-foreground mb-4">
                  ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์
                </p>
                <Button variant="outline">เลือกไฟล์</Button>
              </div>

              {/* Documents List */}
              <div className="space-y-3">
                <h3 className="font-semibold">เอกสารที่มีอยู่</h3>
                {tireData.documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{doc.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(doc.uploadDate).toLocaleDateString('th-TH')} • 
                          {(doc.size / 1024).toFixed(0)} KB
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {doc.type === 'INVOICE' ? 'ใบกำกับ' :
                         doc.type === 'INSPECTION_REPORT' ? 'รายงาน' :
                         doc.type === 'WARRANTY' ? 'การรับประกัน' :
                         doc.type === 'PHOTO' ? 'รูปภาพ' : 'อื่นๆ'}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Enhanced Tire Images with Real Pictures */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">รูปภาพยาง</h3>
                  <Badge variant="outline" className="text-xs">
                    {tireData.images.length} รูป
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {tireData.images.map((imagePath, index) => (
                    <div 
                      key={index} 
                      className="relative group aspect-square bg-muted rounded-lg overflow-hidden border-2 border-border hover:border-primary/50 transition-all cursor-pointer"
                      onClick={() => setSelectedImage(imagePath)}
                    >
                      <Image
                        src={imagePath}
                        alt={`ยาง ${tireData.serialNumber} รูปที่ ${index + 1}`}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      
                      {/* Overlay with image info */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200">
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <p className="text-white text-sm font-medium">รูปภาพ {index + 1}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Eye className="w-3 h-3 text-white" />
                            <span className="text-white text-xs">คลิกเพื่อดูขนาดใหญ่</span>
                          </div>
                        </div>
                      </div>

                      {/* Expand icon */}
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <div className="bg-black/50 rounded-full p-1.5">
                          <Maximize2 className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add new image button */}
                <div className="mt-4 text-center">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    เพิ่มรูปภาพ
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Image Modal for viewing full size */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] p-2">
          <DialogHeader className="px-4 pt-4">
            <DialogTitle>รูปภาพยาง {tireData.serialNumber}</DialogTitle>
            <DialogDescription>
              รูปภาพที่ {selectedImage ? tireData.images.indexOf(selectedImage) + 1 : 0} จากทั้งหมด {tireData.images.length} รูป
            </DialogDescription>
          </DialogHeader>
          <div className="relative aspect-square max-h-[70vh] bg-muted rounded-lg overflow-hidden">
            {selectedImage && (
              <Image
                src={selectedImage}
                alt={`ยาง ${tireData.serialNumber} ขนาดใหญ่`}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            )}
          </div>
          <DialogFooter className="px-4 pb-4">
            <Button variant="outline" onClick={() => setSelectedImage(null)}>
              ปิด
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              ดาวน์โหลด
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>ยืนยันการลบ</DialogTitle>
            <DialogDescription>
              คุณแน่ใจหรือไม่ที่จะลบข้อมูลยาง {tireData.serialNumber}? 
              การดำเนินการนี้ไม่สามารถย้อนกลับได้
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              ยกเลิก
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              ลบข้อมูล
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}