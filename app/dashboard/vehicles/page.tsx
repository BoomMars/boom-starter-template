// app/dashboard/vehicles/page.tsx

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  Truck, 
  Search, 
  Filter,
  Plus,
  Eye,
  Edit,
  RotateCcw,
  Wrench,
  Clock,
  AlertTriangle,
  DollarSign,
  Package,
  History,
  FileText,
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Home,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TireStatusLegend, VehicleVisualization } from "@/components/vehicles/VehicleVisualization";
import { useIsMobile } from "@/hooks/use-mobile";

// Enhanced Types
interface Vehicle {
  id: string;
  name: string;
  type: 'TRUCK' | 'TRAILER' | 'PICKUP';
  licensePlate: string;
  brand: string;
  model: string;
  wheelCount: number;
  isActive: boolean;
  totalTires: number;
  tiresNeedingAttention: number;
  lastMaintenance: string;
  mileage: number;
}

interface TirePosition {
  pos: string;
  status: 'good' | 'warning' | 'critical' | 'empty';
  serial?: string;
  brand?: string;
  size?: string;
  age?: string;
  type: 'FRONT' | 'REAR';
  condition?: string;
  mileage?: number;
  installDate?: string;
  lastCheck?: string;
  axleNumber: number;
  isInnerTire: boolean;
  purchasePrice?: number;
  totalMaintenanceCost?: number;
  // Enhanced maintenance history - last record for each type
  maintenanceHistory?: {
    PRESSURE_CHECK?: MaintenanceRecord;
    ROTATION?: MaintenanceRecord;
    PATCH?: MaintenanceRecord;
    REPLACEMENT?: MaintenanceRecord;
    INSPECTION?: MaintenanceRecord;
    FLIP?: MaintenanceRecord;
  };
}

interface MaintenanceRecord {
  id: string;
  type: 'PRESSURE_CHECK' | 'ROTATION' | 'PATCH' | 'REPLACEMENT' | 'INSPECTION' | 'FLIP';
  date: string;
  performedBy: string;
  cost?: number;
  notes?: string;
  tirePosition?: string;
}

interface WarehouseTire {
  id: string;
  serialNumber: string;
  brand: string;
  size: string;
  condition: 'EXCELLENT' | 'GOOD' | 'FAIR';
  purchasePrice: number;
  purchaseDate: string;
  location: string;
  notes?: string;
}

// Mobile stepper steps
type MobileStep = 'vehicles' | 'visualization' | 'tire-detail';

// Enhanced Sample Data with maintenance history
const vehicles: Vehicle[] = [
  {
    id: 'truck-001',
    name: 'รถสิบล้อ 001',
    type: 'TRUCK',
    licensePlate: 'กข-1234',
    brand: 'Hino',
    model: 'FM 260',
    wheelCount: 10,
    isActive: true,
    totalTires: 10,
    tiresNeedingAttention: 2,
    lastMaintenance: '2024-09-20',
    mileage: 125000
  },
  {
    id: 'truck-002',
    name: 'รถสิบล้อ 002',
    type: 'TRUCK',
    licensePlate: 'กข-5678',
    brand: 'Isuzu',
    model: 'FVM 240',
    wheelCount: 10,
    isActive: true,
    totalTires: 10,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-18',
    mileage: 98000
  },
  {
    id: 'truck-003',
    name: 'รถหกล้อ 001',
    type: 'TRUCK',
    licensePlate: 'กง-1111',
    brand: 'Isuzu',
    model: 'NPR 150',
    wheelCount: 6,
    isActive: true,
    totalTires: 6,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-19',
    mileage: 75000
  },
  {
    id: 'trailer-001',
    name: 'รถพ่วง 001',
    type: 'TRAILER',
    licensePlate: 'กด-9999',
    brand: 'Custom',
    model: 'Semi-Trailer',
    wheelCount: 12,
    isActive: true,
    totalTires: 12,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-21',
    mileage: 0
  },
];

// Enhanced tire positions with maintenance history for each type
const tirePositions: Record<string, TirePosition[]> = {
  'truck-001': [
    {
      pos: 'L1',
      status: 'good',
      serial: 'BR001',
      brand: 'Bridgestone',
      size: '11R',
      age: '6 เดือน',
      type: 'FRONT',
      condition: 'ดีเยี่ยม',
      mileage: 15000,
      installDate: '2024-03-15',
      lastCheck: '2024-09-20',
      axleNumber: 1,
      isInnerTire: false,
      purchasePrice: 12500,
      totalMaintenanceCost: 350,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-001',
          type: 'PRESSURE_CHECK',
          date: '2024-09-20',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 120 PSI'
        },
        INSPECTION: {
          id: 'ins-001',
          type: 'INSPECTION',
          date: '2024-09-01',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'ตรวจสอบรอยแตก สภาพดี'
        },
        ROTATION: {
          id: 'rot-001',
          type: 'ROTATION',
          date: '2024-08-15',
          performedBy: 'ช่างสมชาย',
          cost: 200,
          notes: 'สลับจาก R1 เพื่อการสึกหรอที่เท่ากัน'
        }
      }
    },
    {
      pos: 'R1',
      status: 'good',
      serial: 'BR002',
      brand: 'Bridgestone',
      size: '11R',
      age: '6 เดือน',
      type: 'FRONT',
      condition: 'ดีเยี่ยม',
      mileage: 15000,
      installDate: '2024-03-15',
      lastCheck: '2024-09-20',
      axleNumber: 1,
      isInnerTire: false,
      purchasePrice: 12500,
      totalMaintenanceCost: 200,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-002',
          type: 'PRESSURE_CHECK',
          date: '2024-09-20',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 118 PSI'
        },
        INSPECTION: {
          id: 'ins-002',
          type: 'INSPECTION',
          date: '2024-09-01',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สภาพดี'
        },
        ROTATION: {
          id: 'rot-002',
          type: 'ROTATION',
          date: '2024-08-15',
          performedBy: 'ช่างสมชาย',
          cost: 200,
          notes: 'สลับไป L1'
        }
      }
    },
    {
      pos: 'L2',
      status: 'warning',
      serial: 'LL003',
      brand: 'LingLong',
      size: '11R',
      age: '14 เดือน',
      type: 'REAR',
      condition: 'ปานกลาง',
      mileage: 35000,
      installDate: '2023-07-10',
      lastCheck: '2024-09-18',
      axleNumber: 2,
      isInnerTire: false,
      purchasePrice: 8500,
      totalMaintenanceCost: 850,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-003',
          type: 'PRESSURE_CHECK',
          date: '2024-09-18',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ลมต่ำ เติมแล้ว 115 PSI'
        },
        PATCH: {
          id: 'pat-001',
          type: 'PATCH',
          date: '2024-09-18',
          performedBy: 'ช่างสมชาย',
          cost: 350,
          notes: 'ปะรอยแทงเล็กจากตะปู'
        },
        INSPECTION: {
          id: 'ins-003',
          type: 'INSPECTION',
          date: '2024-08-20',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'พบรอยแตกเล็กน้อย ยังใช้ได้'
        },
        FLIP: {
          id: 'flip-001',
          type: 'FLIP',
          date: '2024-07-15',
          performedBy: 'ช่างมานะ',
          cost: 500,
          notes: 'กลับหน้ายางเพื่อใช้ให้เต็มที่'
        }
      }
    },
    {
      pos: 'L3',
      status: 'good',
      serial: 'LL005',
      brand: 'LingLong',
      size: '11R',
      age: '8 เดือน',
      type: 'REAR',
      condition: 'ดี',
      mileage: 20000,
      installDate: '2024-01-15',
      lastCheck: '2024-09-20',
      axleNumber: 2,
      isInnerTire: true,
      purchasePrice: 8500,
      totalMaintenanceCost: 200,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-004',
          type: 'PRESSURE_CHECK',
          date: '2024-09-20',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 120 PSI'
        },
        INSPECTION: {
          id: 'ins-004',
          type: 'INSPECTION',
          date: '2024-08-25',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สภาพดี ยางใน ไม่มีปัญหา'
        }
      }
    },
    {
      pos: 'R2',
      status: 'warning',
      serial: 'LL004',
      brand: 'LingLong',
      size: '11R',
      age: '14 เดือน',
      type: 'REAR',
      condition: 'ปานกลาง',
      mileage: 35000,
      installDate: '2023-07-10',
      lastCheck: '2024-09-18',
      axleNumber: 2,
      isInnerTire: false,
      purchasePrice: 8500,
      totalMaintenanceCost: 400,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-005',
          type: 'PRESSURE_CHECK',
          date: '2024-09-18',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 118 PSI'
        },
        INSPECTION: {
          id: 'ins-005',
          type: 'INSPECTION',
          date: '2024-08-20',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'เริ่มมีรอยสึกหรอ ติดตามต่อ'
        }
      }
    },
    {
      pos: 'R3',
      status: 'good',
      serial: 'LL006',
      brand: 'LingLong',
      size: '11R',
      age: '8 เดือน',
      type: 'REAR',
      condition: 'ดี',
      mileage: 20000,
      installDate: '2024-01-15',
      lastCheck: '2024-09-20',
      axleNumber: 2,
      isInnerTire: true,
      purchasePrice: 8500,
      totalMaintenanceCost: 150,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-006',
          type: 'PRESSURE_CHECK',
          date: '2024-09-20',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 119 PSI'
        },
        INSPECTION: {
          id: 'ins-006',
          type: 'INSPECTION',
          date: '2024-08-25',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สภาพดี'
        }
      }
    },
    {
      pos: 'L4',
      status: 'critical',
      serial: 'LL007',
      brand: 'LingLong',
      size: '11R',
      age: '18 เดือน',
      type: 'REAR',
      condition: 'ต้องเปลี่ยน',
      mileage: 45000,
      installDate: '2023-03-10',
      lastCheck: '2024-09-15',
      axleNumber: 3,
      isInnerTire: false,
      purchasePrice: 8500,
      totalMaintenanceCost: 1200,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-007',
          type: 'PRESSURE_CHECK',
          date: '2024-09-15',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'ลมรั่วช้า ต้องเติมบ่อย'
        },
        INSPECTION: {
          id: 'ins-007',
          type: 'INSPECTION',
          date: '2024-09-15',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สึกหรอมาก ต้องเปลี่ยนด่วน'
        },
        PATCH: {
          id: 'pat-002',
          type: 'PATCH',
          date: '2024-08-10',
          performedBy: 'ช่างมานะ',
          cost: 400,
          notes: 'ปะรอยแตกใหญ่ รอยที่ 3'
        },
        FLIP: {
          id: 'flip-002',
          type: 'FLIP',
          date: '2024-06-01',
          performedBy: 'ช่างสมชาย',
          cost: 500,
          notes: 'กลับหน้ายางครั้งที่ 2'
        }
      }
    },
    {
      pos: 'L5',
      status: 'good',
      serial: 'BR009',
      brand: 'Bridgestone',
      size: '11R',
      age: '10 เดือน',
      type: 'REAR',
      condition: 'ดี',
      mileage: 25000,
      installDate: '2023-11-20',
      lastCheck: '2024-09-20',
      axleNumber: 3,
      isInnerTire: true,
      purchasePrice: 12500,
      totalMaintenanceCost: 300,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-008',
          type: 'PRESSURE_CHECK',
          date: '2024-09-20',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 121 PSI'
        },
        INSPECTION: {
          id: 'ins-008',
          type: 'INSPECTION',
          date: '2024-09-01',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สภาพดี ยางคุณภาพสูง'
        },
        ROTATION: {
          id: 'rot-003',
          type: 'ROTATION',
          date: '2024-07-15',
          performedBy: 'ช่างสมชาย',
          cost: 300,
          notes: 'สลับกับ R5'
        }
      }
    },
    {
      pos: 'R4',
      status: 'critical',
      serial: 'LL008',
      brand: 'LingLong',
      size: '11R',
      age: '18 เดือน',
      type: 'REAR',
      condition: 'ต้องเปลี่ยน',
      mileage: 45000,
      installDate: '2023-03-10',
      lastCheck: '2024-09-15',
      axleNumber: 3,
      isInnerTire: false,
      purchasePrice: 8500,
      totalMaintenanceCost: 950,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-009',
          type: 'PRESSURE_CHECK',
          date: '2024-09-15',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'ลมรั่วเร็วมาก ต้องเปลี่ยน'
        },
        INSPECTION: {
          id: 'ins-009',
          type: 'INSPECTION',
          date: '2024-09-15',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สึกหรอมาก ไม่ปลอดภัย'
        },
        PATCH: {
          id: 'pat-003',
          type: 'PATCH',
          date: '2024-07-20',
          performedBy: 'ช่างมานะ',
          cost: 450,
          notes: 'ปะรอยใหญ่ แต่ยังรั่ว'
        }
      }
    },
    {
      pos: 'R5',
      status: 'good',
      serial: 'BR010',
      brand: 'Bridgestone',
      size: '11R',
      age: '10 เดือน',
      type: 'REAR',
      condition: 'ดี',
      mileage: 25000,
      installDate: '2023-11-20',
      lastCheck: '2024-09-20',
      axleNumber: 3,
      isInnerTire: true,
      purchasePrice: 12500,
      totalMaintenanceCost: 250,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-010',
          type: 'PRESSURE_CHECK',
          date: '2024-09-20',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 120 PSI'
        },
        INSPECTION: {
          id: 'ins-010',
          type: 'INSPECTION',
          date: '2024-09-01',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'สภาพดี'
        },
        ROTATION: {
          id: 'rot-004',
          type: 'ROTATION',
          date: '2024-07-15',
          performedBy: 'ช่างสมชาย',
          cost: 250,
          notes: 'สลับกับ L5'
        }
      }
    },
  ],
  // Add simplified data for other vehicles
  'truck-003': [
    {
      pos: 'L1',
      status: 'good',
      serial: 'BR201',
      brand: 'Bridgestone',
      size: '11R',
      age: '4 เดือน',
      type: 'FRONT',
      condition: 'ดีเยี่ยม',
      mileage: 8000,
      installDate: '2024-05-15',
      lastCheck: '2024-09-19',
      axleNumber: 1,
      isInnerTire: false,
      purchasePrice: 12500,
      totalMaintenanceCost: 100,
      maintenanceHistory: {
        PRESSURE_CHECK: {
          id: 'pc-201',
          type: 'PRESSURE_CHECK',
          date: '2024-09-19',
          performedBy: 'ช่างสมชาย',
          cost: 0,
          notes: 'ปกติ 118 PSI'
        },
        INSPECTION: {
          id: 'ins-201',
          type: 'INSPECTION',
          date: '2024-08-15',
          performedBy: 'ช่างสมพงษ์',
          cost: 0,
          notes: 'ยางใหม่ สภาพดีเยี่ยม'
        }
      }
    },
    // ... Add other tire positions for truck-003
  ]
};

// Warehouse tires for replacement selection
const warehouseTires: WarehouseTire[] = [
  {
    id: 'wh-001',
    serialNumber: 'BR101',
    brand: 'Bridgestone',
    size: '11R',
    condition: 'EXCELLENT',
    purchasePrice: 12500,
    purchaseDate: '2024-08-15',
    location: 'คลัง A-1',
    notes: 'ยางใหม่ พร้อมใช้งาน'
  },
  {
    id: 'wh-002',
    serialNumber: 'LL301',
    brand: 'LingLong',
    size: '11R',
    condition: 'EXCELLENT',
    purchasePrice: 8500,
    purchaseDate: '2024-09-01',
    location: 'คลัง A-2',
    notes: 'ยางใหม่ จากล็อตล่าสุด'
  },
  {
    id: 'wh-003',
    serialNumber: 'BR102',
    brand: 'Bridgestone',
    size: '11R',
    condition: 'GOOD',
    purchasePrice: 12500,
    purchaseDate: '2024-07-20',
    location: 'คลัง A-1',
    notes: 'ยางคืนจากรถพ่วง สภาพดี'
  },
  {
    id: 'wh-004',
    serialNumber: 'MC401',
    brand: 'Michelin',
    size: '11R',
    condition: 'EXCELLENT',
    purchasePrice: 15000,
    purchaseDate: '2024-09-10',
    location: 'คลัง B-1',
    notes: 'ยางพรีเมียม สำหรับรถหัวลาก'
  },
  {
    id: 'wh-005',
    serialNumber: 'LL302',
    brand: 'LingLong',
    size: '295/80',
    condition: 'EXCELLENT',
    purchasePrice: 9000,
    purchaseDate: '2024-08-25',
    location: 'คลัง A-3',
    notes: 'ยางเทรลเลอร์ ใหม่'
  }
];

const maintenanceHistory: Record<string, MaintenanceRecord[]> = {
  'truck-001': [
    {
      id: '1',
      type: 'PRESSURE_CHECK',
      date: '2024-09-20',
      performedBy: 'ช่างสมชาย',
      notes: 'เช็คลมยางทุกตำแหน่ง - ปกติ'
    },
    {
      id: '2',
      type: 'PATCH',
      date: '2024-09-18',
      performedBy: 'ช่างสมชาย',
      cost: 350,
      notes: 'ปะยาง L2 - รอยแทงเล็ก',
      tirePosition: 'L2'
    },
    {
      id: '3',
      type: 'ROTATION',
      date: '2024-08-15',
      performedBy: 'ช่างสมพงษ์',
      cost: 800,
      notes: 'สลับยางหน้า-หลัง'
    }
  ]
};

export default function VehiclesPage() {
  const isMobile = useIsMobile();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(vehicles[0]);
  const [selectedTirePosition, setSelectedTirePosition] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [showMaintenanceDialog, setShowMaintenanceDialog] = useState(false);
  const [showTireReplaceDialog, setShowTireReplaceDialog] = useState(false);
  const [showHistoryDialog, setShowHistoryDialog] = useState(false);
  
  // Mobile stepper state
  const [mobileStep, setMobileStep] = useState<MobileStep>('vehicles');

  // Filter vehicles based on search and type
  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.licensePlate.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || 
                       filterType === vehicle.type || 
                       filterType === vehicle.wheelCount.toString();
    return matchesSearch && matchesType;
  });

  const selectedTireData = selectedTirePosition ? 
    tirePositions[selectedVehicle.id]?.find(t => t.pos === selectedTirePosition) || null : null;

  // Mobile step handlers
  const handleVehicleSelect = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setSelectedTirePosition(null);
    if (isMobile) {
      setMobileStep('visualization');
    }
  };

  const handleTireSelect = (position: string) => {
    setSelectedTirePosition(position);
    if (isMobile) {
      setMobileStep('tire-detail');
    }
  };

  const handleBackToVehicles = () => {
    setMobileStep('vehicles');
    setSelectedTirePosition(null);
  };

  const handleBackToVisualization = () => {
    setMobileStep('visualization');
    setSelectedTirePosition(null);
  };

  // Mobile Breadcrumb Component
  const MobileBreadcrumb = () => {
    if (!isMobile) return null;

    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 overflow-x-auto">
        <button 
          onClick={handleBackToVehicles}
          className={cn(
            "flex items-center gap-1 whitespace-nowrap",
            mobileStep === 'vehicles' ? 'text-primary font-medium' : 'hover:text-foreground'
          )}
        >
          <Home className="w-4 h-4" />
          รายการรถ
        </button>
        
        {mobileStep !== 'vehicles' && (
          <>
            <ChevronRight className="w-4 h-4" />
            <button 
              onClick={handleBackToVisualization}
              className={cn(
                "flex items-center gap-1 whitespace-nowrap",
                mobileStep === 'visualization' ? 'text-primary font-medium' : 'hover:text-foreground'
              )}
            >
              <Eye className="w-4 h-4" />
              {selectedVehicle.name}
            </button>
          </>
        )}

        {mobileStep === 'tire-detail' && selectedTirePosition && (
          <>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary font-medium whitespace-nowrap">
              ตำแหน่ง {selectedTirePosition}
            </span>
          </>
        )}
      </div>
    );
  };

  // Desktop Layout
  if (!isMobile) {
    return (
      <div className="flex flex-1 flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">จัดการยางรถ</h1>
            <p className="text-muted-foreground">
              ติดตาม สถานะ และบำรุงรักษายางของรถบรรทุก รถพ่วง และรถกระบะ
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              เพิ่มรถใหม่
            </Button>
            <Button size="sm">
              <FileText className="h-4 w-4 mr-2" />
              รายงาน
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-7">
          {/* Vehicle List */}
          <Card className="lg:col-span-3 shadow-soft">
            <CardHeader>
              <CardTitle>รายการรถ</CardTitle>
              <CardDescription>
                เลือกรถเพื่อดูสถานะยางและข้อมูลการบำรุงรักษา
              </CardDescription>
              
              {/* Search and Filter */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ค้นหารถ..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-36">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ทั้งหมด</SelectItem>
                    <SelectItem value="TRUCK">รถบรรทุก</SelectItem>
                    <SelectItem value="TRAILER">รถพ่วง</SelectItem>
                    <SelectItem value="PICKUP">กระบะ</SelectItem>
                    <SelectItem value="4">4 ล้อ</SelectItem>
                    <SelectItem value="6">6 ล้อ</SelectItem>
                    <SelectItem value="10">10 ล้อ</SelectItem>
                    <SelectItem value="12">12 ล้อ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard 
                  key={vehicle.id}
                  vehicle={vehicle}
                  isSelected={selectedVehicle.id === vehicle.id}
                  onClick={() => handleVehicleSelect(vehicle)}
                />
              ))}
            </CardContent>
          </Card>

          {/* Vehicle Visualization */}
          <Card className="lg:col-span-4 shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>ตำแหน่งยาง - {selectedVehicle.name}</CardTitle>
                  <CardDescription>
                    คลิกที่ตำแหน่งยางเพื่อดูรายละเอียดและดำเนินการ
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowHistoryDialog(true)}
                  >
                    <History className="h-4 w-4 mr-2" />
                    ประวัติ
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <VehicleVisualization 
                vehicle={selectedVehicle}
                tirePositions={tirePositions[selectedVehicle.id] || []}
                selectedPosition={selectedTirePosition}
                onPositionSelect={handleTireSelect}
              />
              
              <div className="mt-6">
                <TireStatusLegend />
              </div>

              {selectedTireData && (
                <EnhancedTireDetailsPanel 
                  tire={selectedTireData}
                  vehicle={selectedVehicle}
                  onReplace={() => setShowTireReplaceDialog(true)}
                  onMaintenance={() => setShowMaintenanceDialog(true)}
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Dialogs */}
        <EnhancedMaintenanceDialog 
          open={showMaintenanceDialog}
          onOpenChange={setShowMaintenanceDialog}
          vehicle={selectedVehicle}
          tire={selectedTireData}
        />

        <EnhancedTireReplaceDialog 
          open={showTireReplaceDialog}
          onOpenChange={setShowTireReplaceDialog}
          vehicle={selectedVehicle}
          currentTire={selectedTireData}
          warehouseTires={warehouseTires}
        />

        <HistoryDialog 
          open={showHistoryDialog}
          onOpenChange={setShowHistoryDialog}
          vehicle={selectedVehicle}
          history={maintenanceHistory[selectedVehicle.id] || []}
        />
      </div>
    );
  }

  // Mobile Layout with Stepper (same structure but with enhanced components)
  return (
    <div className="flex flex-1 flex-col gap-4">
      {/* Mobile Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">จัดการยางรถ</h1>
          <p className="text-sm text-muted-foreground">
            ติดตามสถานะและบำรุงรักษายาง
          </p>
        </div>
        <Button size="sm" variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          เพิ่ม
        </Button>
      </div>

      {/* Mobile Breadcrumb */}
      <MobileBreadcrumb />

      {/* Mobile Step Content */}
      <Card className="shadow-soft">
        {/* Step 1: Vehicle List */}
        {mobileStep === 'vehicles' && (
          <>
            <CardHeader>
              <CardTitle className="text-lg">เลือกรถ</CardTitle>
              <CardDescription>
                เลือกรถที่ต้องการจัดการยาง
              </CardDescription>
              
              {/* Mobile Search and Filter */}
              <div className="space-y-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="ค้นหารถ..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="กรองตามประเภท" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">ทั้งหมด</SelectItem>
                    <SelectItem value="TRUCK">รถบรรทุก</SelectItem>
                    <SelectItem value="TRAILER">รถพ่วง</SelectItem>
                    <SelectItem value="PICKUP">กระบะ</SelectItem>
                    <SelectItem value="4">4 ล้อ</SelectItem>
                    <SelectItem value="6">6 ล้อ</SelectItem>
                    <SelectItem value="10">10 ล้อ</SelectItem>
                    <SelectItem value="12">12 ล้อ</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard 
                  key={vehicle.id}
                  vehicle={vehicle}
                  isSelected={selectedVehicle.id === vehicle.id}
                  onClick={() => handleVehicleSelect(vehicle)}
                  mobile
                />
              ))}
            </CardContent>
          </>
        )}

        {/* Step 2: Vehicle Visualization */}
        {mobileStep === 'visualization' && (
          <>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleBackToVehicles}
                      className="p-1 h-auto"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </Button>
                    <CardTitle className="text-lg">{selectedVehicle.name}</CardTitle>
                  </div>
                  <CardDescription>
                    คลิกที่ตำแหน่งยางเพื่อดูรายละเอียด
                  </CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowHistoryDialog(true)}
                >
                  <History className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <VehicleVisualization 
                vehicle={selectedVehicle}
                tirePositions={tirePositions[selectedVehicle.id] || []}
                selectedPosition={selectedTirePosition}
                onPositionSelect={handleTireSelect}
              />
              
              <div className="mt-4">
                <TireStatusLegend />
              </div>

              {/* Mobile Quick Actions */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setShowMaintenanceDialog(true)}
                  className="flex flex-col gap-1 h-auto py-3"
                >
                  <Wrench className="h-5 w-5" />
                  <span className="text-xs">บำรุงรักษา</span>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setShowHistoryDialog(true)}
                  className="flex flex-col gap-1 h-auto py-3"
                >
                  <History className="h-5 w-5" />
                  <span className="text-xs">ประวัติ</span>
                </Button>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 3: Tire Detail */}
        {mobileStep === 'tire-detail' && selectedTireData && (
          <>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToVisualization}
                  className="p-1 h-auto"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <div>
                  <CardTitle className="text-lg">ตำแหน่ง {selectedTireData.pos}</CardTitle>
                  <CardDescription>
                    {selectedVehicle.name} - รายละเอียดยาง
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <MobileTireDetails 
                tire={selectedTireData}
                vehicle={selectedVehicle}
                onReplace={() => setShowTireReplaceDialog(true)}
                onMaintenance={() => setShowMaintenanceDialog(true)}
              />
            </CardContent>
          </>
        )}
      </Card>

      {/* Mobile Enhanced Dialogs */}
      <EnhancedMaintenanceDialog 
        open={showMaintenanceDialog}
        onOpenChange={setShowMaintenanceDialog}
        vehicle={selectedVehicle}
        tire={selectedTireData}
      />

      <EnhancedTireReplaceDialog 
        open={showTireReplaceDialog}
        onOpenChange={setShowTireReplaceDialog}
        vehicle={selectedVehicle}
        currentTire={selectedTireData}
        warehouseTires={warehouseTires}
      />

      <HistoryDialog 
        open={showHistoryDialog}
        onOpenChange={setShowHistoryDialog}
        vehicle={selectedVehicle}
        history={maintenanceHistory[selectedVehicle.id] || []}
      />
    </div>
  );
}

// Enhanced Tire Details Panel with Maintenance History Table
function EnhancedTireDetailsPanel({ 
  tire, 
  vehicle,
  onReplace, 
  onMaintenance 
}: { 
  tire: TirePosition; 
  vehicle: Vehicle;
  onReplace: () => void; 
  onMaintenance: () => void; 
}) {
  return (
    <Card className="mt-6 border-primary/30 bg-primary/5 shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          รายละเอียดยาง - ตำแหน่ง {tire.pos}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Information Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="text-sm">
              <span className="text-muted-foreground">Serial Number:</span>
              <div className="font-semibold text-base">{tire.serial}</div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">ยี่ห้อ/ขนาด:</span>
              <div className="font-semibold">{tire.brand} {tire.size}</div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">ประเภท:</span>
              <div className="font-semibold">{tire.type === 'FRONT' ? 'ยางหน้า' : 'ยางหลัง'}</div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">ตำแหน่ง:</span>
              <div className="font-semibold">เพลาที่ {tire.axleNumber} {tire.isInnerTire ? '(ใน)' : '(นอก)'}</div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="text-sm">
              <span className="text-muted-foreground">สภาพ:</span>
              <div className="mt-1">
                <Badge className={cn(getStatusClasses(tire.status))}>
                  {getStatusText(tire.status)}
                </Badge>
              </div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">อายุการใช้งาน:</span>
              <div className="font-semibold">{tire.age}</div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">ระยะทาง:</span>
              <div className="font-semibold">{tire.mileage?.toLocaleString()} km</div>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">วันที่ติดตั้ง:</span>
              <div className="font-semibold">
                {tire.installDate ? new Date(tire.installDate).toLocaleDateString('th-TH') : 'N/A'}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Financial Information */}
        <div>
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            ข้อมูลการเงิน
          </h4>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">ราคาซื้อ:</span>
              <div className="font-semibold text-primary">
                ฿{tire.purchasePrice?.toLocaleString() || 'N/A'}
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">ค่าบำรุงรักษา:</span>
              <div className="font-semibold text-warning">
                ฿{tire.totalMaintenanceCost?.toLocaleString() || '0'}
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">ต้นทุนรวม:</span>
              <div className="font-semibold">
                ฿{((tire.purchasePrice || 0) + (tire.totalMaintenanceCost || 0)).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Enhanced Maintenance History Table */}
        <div>
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <Wrench className="w-4 h-4" />
            การบำรุงรักษาล่าสุด (แต่ละประเภท)
          </h4>
          
          {tire.maintenanceHistory && Object.keys(tire.maintenanceHistory).length > 0 ? (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">ประเภท</TableHead>
                    <TableHead className="w-[100px]">วันที่</TableHead>
                    <TableHead className="w-[100px]">ผู้ปฏิบัติงาน</TableHead>
                    <TableHead className="w-[80px] text-right">ค่าใช้จ่าย</TableHead>
                    <TableHead>หมายเหตุ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(tire.maintenanceHistory).map(([type, record]) => (
                    <TableRow key={type}>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {getMaintenanceTypeLabel(type)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(record.date).toLocaleDateString('th-TH', {
                          day: '2-digit',
                          month: '2-digit',
                          year: '2-digit'
                        })}
                      </TableCell>
                      <TableCell className="text-xs">
                        {record.performedBy}
                      </TableCell>
                      <TableCell className="text-xs text-right">
                        {record.cost ? (
                          <span className="text-warning font-medium">
                            ฿{record.cost.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">ฟรี</span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">
                        {record.notes || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-6 text-muted-foreground border rounded-lg">
              <Wrench className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">ยังไม่มีประวัติการบำรุงรักษา</p>
            </div>
          )}
        </div>

        <Separator />
        
        {/* Action Buttons */}
        <div className="flex gap-3 flex-wrap">
          <Button 
            size="sm" 
            onClick={onMaintenance} 
            className="bg-primary hover:bg-primary/90"
          >
            <Wrench className="w-4 h-4 mr-2" />
            บันทึกการบำรุงรักษา
          </Button>

          <Button 
            size="sm" 
            variant="outline" 
            onClick={onReplace} 
            className="text-success border-success/30 hover:bg-success/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            เปลี่ยนยาง
          </Button>

          <Button 
            size="sm" 
            variant="outline" 
            className="text-info border-info/30 hover:bg-info/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            สลับยาง
          </Button>

          <Button 
            size="sm" 
            variant="outline" 
            className="text-muted-foreground border-muted-foreground/30 hover:bg-muted/10"
          >
            <Clock className="w-4 h-4 mr-2" />
            ประวัติยาง
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Enhanced Mobile Tire Details Component with Maintenance Table
function MobileTireDetails({ 
  tire, 
  vehicle,
  onReplace, 
  onMaintenance 
}: { 
  tire: TirePosition; 
  vehicle: Vehicle;
  onReplace: () => void; 
  onMaintenance: () => void; 
}) {
  return (
    <div className="space-y-4">
      {/* Status Badge */}
      <div className="flex items-center justify-center">
        <Badge className={cn("text-sm px-4 py-2", getStatusClasses(tire.status))}>
          {getStatusText(tire.status)}
        </Badge>
      </div>

      {/* Basic Information */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="space-y-3">
          <div>
            <span className="text-muted-foreground text-xs">Serial Number</span>
            <div className="font-medium">{tire.serial}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ยี่ห้อ/ขนาด</span>
            <div className="font-medium">{tire.brand} {tire.size}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ประเภท</span>
            <div className="font-medium">{tire.type === 'FRONT' ? 'ยางหน้า' : 'ยางหลัง'}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ตำแหน่ง</span>
            <div className="font-medium">เพลาที่ {tire.axleNumber} {tire.isInnerTire ? '(ใน)' : '(นอก)'}</div>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <span className="text-muted-foreground text-xs">อายุการใช้งาน</span>
            <div className="font-medium">{tire.age}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ระยะทาง</span>
            <div className="font-medium">{tire.mileage?.toLocaleString()} km</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">วันที่ติดตั้ง</span>
            <div className="font-medium">
              {tire.installDate ? new Date(tire.installDate).toLocaleDateString('th-TH') : 'N/A'}
            </div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ตรวจล่าสุด</span>
            <div className="font-medium">
              {tire.lastCheck ? new Date(tire.lastCheck).toLocaleDateString('th-TH') : 'N/A'}
            </div>
          </div>
        </div>
      </div>

      {/* Financial Info */}
      <div className="p-3 bg-muted/30 rounded-lg">
        <h4 className="font-semibold text-sm mb-2 flex items-center gap-1">
          <DollarSign className="w-4 h-4" />
          ข้อมูลการเงิน
        </h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-muted-foreground">ราคาซื้อ:</span>
            <div className="font-semibold text-primary">฿{tire.purchasePrice?.toLocaleString() || 'N/A'}</div>
          </div>
          <div>
            <span className="text-muted-foreground">ค่าบำรุงรักษา:</span>
            <div className="font-semibold text-warning">฿{tire.totalMaintenanceCost?.toLocaleString() || '0'}</div>
          </div>
        </div>
      </div>

      {/* Mobile Maintenance History */}
      <div className="p-3 bg-info/5 rounded-lg border border-info/20">
        <h4 className="font-semibold text-sm mb-3 flex items-center gap-1">
          <Wrench className="w-4 h-4" />
          การบำรุงรักษาล่าสุด
        </h4>
        
        {tire.maintenanceHistory && Object.keys(tire.maintenanceHistory).length > 0 ? (
          <div className="space-y-3">
            {Object.entries(tire.maintenanceHistory).map(([type, record]) => (
              <div key={type} className="bg-background/50 rounded-md p-2 border">
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="outline" className="text-xs">
                    {getMaintenanceTypeLabel(type)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(record.date).toLocaleDateString('th-TH')}
                  </span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ผู้ปฏิบัติงาน:</span>
                    <span className="font-medium">{record.performedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ค่าใช้จ่าย:</span>
                    <span className="font-medium">
                      {record.cost ? (
                        <span className="text-warning">฿{record.cost.toLocaleString()}</span>
                      ) : (
                        <span className="text-muted-foreground">ฟรี</span>
                      )}
                    </span>
                  </div>
                  {record.notes && (
                    <div className="mt-1 pt-1 border-t border-border/50">
                      <span className="text-muted-foreground text-xs">{record.notes}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 text-muted-foreground">
            <Wrench className="w-6 h-6 mx-auto mb-1 opacity-50" />
            <p className="text-xs">ยังไม่มีประวัติการบำรุงรักษา</p>
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button 
          onClick={onMaintenance}
          className="flex flex-col gap-1 h-auto py-3 bg-primary hover:bg-primary/90"
        >
          <Wrench className="w-5 h-5" />
          <span className="text-xs">บันทึกการดูแล</span>
        </Button>
        <Button 
          variant="outline" 
          onClick={onReplace}
          className="flex flex-col gap-1 h-auto py-3 text-success border-success/30 hover:bg-success/10"
        >
          <RotateCcw className="w-5 h-5" />
          <span className="text-xs">เปลี่ยนยาง</span>
        </Button>
      </div>
    </div>
  );
}

// Enhanced Maintenance Dialog
function EnhancedMaintenanceDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  tire
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  tire: TirePosition | null;
}) {
  const [maintenanceType, setMaintenanceType] = useState<string>("");
  const [cost, setCost] = useState("");
  const [notes, setNotes] = useState("");
  const [performedBy, setPerformedBy] = useState("ช่างสมชาย");

  const maintenanceTypes = [
    { value: 'PRESSURE_CHECK', label: 'เช็คลมยาง' },
    { value: 'PATCH', label: 'ปะยาง' },
    { value: 'FLIP', label: 'กลับหน้ายาง' },
    { value: 'INSPECTION', label: 'ตรวจสอบทั่วไป' },
    { value: 'ROTATION', label: 'สลับยาง' },
  ];

  const mechanics = [
    'ช่างสมชาย',
    'ช่างสมพงษ์',
    'ช่างมานะ',
    'ช่างประยุทธ'
  ];

  const handleSubmit = () => {
    // Here you would typically save to your backend
    console.log('Maintenance record:', {
      vehicleId: vehicle.id,
      tirePosition: tire?.pos,
      maintenanceType,
      cost: parseFloat(cost) || 0,
      notes,
      performedBy,
      date: new Date().toISOString()
    });
    
    // Reset form
    setMaintenanceType("");
    setCost("");
    setNotes("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5" />
            บันทึกการบำรุงรักษา
          </DialogTitle>
          <DialogDescription>
            {vehicle.name} {tire ? `- ตำแหน่ง ${tire.pos}` : ''}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Current Tire Info (if specific tire selected) */}
          {tire && (
            <div className="p-3 bg-muted/30 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">ข้อมูลยางปัจจุบัน</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>Serial: {tire.serial}</div>
                <div>ยี่ห้อ: {tire.brand} {tire.size}</div>
                <div>สภาพ: {getStatusText(tire.status)}</div>
                <div>อายุ: {tire.age}</div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="maintenance-type">ประเภทการบำรุงรักษา</Label>
            <Select value={maintenanceType} onValueChange={setMaintenanceType}>
              <SelectTrigger>
                <SelectValue placeholder="เลือกประเภทการบำรุงรักษา" />
              </SelectTrigger>
              <SelectContent>
                {maintenanceTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="performed-by">ผู้ปฏิบัติงาน</Label>
            <Select value={performedBy} onValueChange={setPerformedBy}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mechanics.map((mechanic) => (
                  <SelectItem key={mechanic} value={mechanic}>
                    {mechanic}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cost">ค่าใช้จ่าย (บาท)</Label>
            <Input
              id="cost"
              type="number"
              placeholder="0"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              ใส่ 0 หรือเว้นว่างสำหรับงานที่ไม่มีค่าใช้จ่าย (เช่น เช็คลมยาง)
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="notes">หมายเหตุ</Label>
            <Textarea
              id="notes"
              placeholder="รายละเอียดการทำงาน..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={!maintenanceType}
            className="bg-primary hover:bg-primary/90"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            บันทึกการบำรุงรักษา
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Enhanced Tire Replace Dialog
function EnhancedTireReplaceDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  currentTire,
  warehouseTires
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  currentTire: TirePosition | null;
  warehouseTires: WarehouseTire[];
}) {
  const [selectedWarehouseTire, setSelectedWarehouseTire] = useState("");
  const [reason, setReason] = useState("");
  const [installationCost, setInstallationCost] = useState("");
  const [notes, setNotes] = useState("");

  const replacementReasons = [
    { value: 'worn', label: 'ยางสึกหรอ' },
    { value: 'damaged', label: 'ยางชำรุด' },
    { value: 'puncture', label: 'ยางแตก' },
    { value: 'preventive', label: 'การบำรุงรักษาเชิงป้องกัน' },
    { value: 'upgrade', label: 'อัพเกรดยาง' }
  ];

  // Filter warehouse tires by compatible size
  const compatibleTires = warehouseTires.filter(tire => 
    !currentTire || tire.size === currentTire.size
  );

  const selectedTireData = warehouseTires.find(tire => tire.id === selectedWarehouseTire);

  const handleSubmit = () => {
    if (!selectedWarehouseTire || !reason) return;

    // Here you would typically save to your backend
    console.log('Tire replacement:', {
      vehicleId: vehicle.id,
      currentTire: currentTire,
      newTireId: selectedWarehouseTire,
      reason,
      installationCost: parseFloat(installationCost) || 0,
      notes,
      date: new Date().toISOString()
    });
    
    // Reset form
    setSelectedWarehouseTire("");
    setReason("");
    setInstallationCost("");
    setNotes("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5" />
            เปลี่ยนยาง
          </DialogTitle>
          <DialogDescription>
            {vehicle.name} - ตำแหน่ง {currentTire?.pos}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Current Tire Info */}
          {currentTire && (
            <div className="p-4 bg-muted/30 rounded-lg">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Package className="w-4 h-4" />
                ยางเดิม
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Serial Number:</span>
                  <div className="font-medium">{currentTire.serial}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">ยี่ห้อ/ขนาด:</span>
                  <div className="font-medium">{currentTire.brand} {currentTire.size}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">สภาพปัจจุบัน:</span>
                  <div>
                    <Badge className={getStatusClasses(currentTire.status)}>
                      {getStatusText(currentTire.status)}
                    </Badge>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">ระยะทาง:</span>
                  <div className="font-medium">{currentTire.mileage?.toLocaleString()} km</div>
                </div>
              </div>
            </div>
          )}

          <Separator />

          {/* New Tire Selection */}
          <div className="space-y-3">
            <Label htmlFor="warehouse-tire">เลือกยางจากคลัง</Label>
            <Select value={selectedWarehouseTire} onValueChange={setSelectedWarehouseTire}>
              <SelectTrigger>
                <SelectValue placeholder="เลือกยางใหม่จากคลัง" />
              </SelectTrigger>
              <SelectContent>
                {compatibleTires.length > 0 ? (
                  compatibleTires.map((tire) => (
                    <SelectItem key={tire.id} value={tire.id}>
                      <div className="flex items-center justify-between w-full">
                        <span className="font-medium">{tire.serialNumber}</span>
                        <span className="text-muted-foreground ml-2">
                          {tire.brand} {tire.size} - {getConditionLabel(tire.condition)}
                        </span>
                      </div>
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="no-tires" disabled>
                    ไม่มียางที่เข้ากันในคลัง
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            
            {compatibleTires.length === 0 && (
              <p className="text-sm text-muted-foreground">
                ไม่มียางขนาด {currentTire?.size} ในคลัง กรุณาเพิ่มยางใหม่หรือเลือกขนาดอื่น
              </p>
            )}
          </div>

          {/* Selected Tire Details */}
          {selectedTireData && (
            <div className="p-4 bg-success/5 rounded-lg border border-success/20">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                ยางใหม่ที่เลือก
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Serial Number:</span>
                  <div className="font-medium">{selectedTireData.serialNumber}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">ยี่ห้อ/ขนาด:</span>
                  <div className="font-medium">{selectedTireData.brand} {selectedTireData.size}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">สภาพ:</span>
                  <div>
                    <Badge className="tire-status-good">
                      {getConditionLabel(selectedTireData.condition)}
                    </Badge>
                  </div>
                </div>

                <div>
                  <span className="text-muted-foreground">ตำแหน่งในคลัง:</span>
                  <div className="font-medium">{selectedTireData.location}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">วันที่ซื้อ:</span>
                  <div className="font-medium">{new Date(selectedTireData.purchaseDate).toLocaleDateString('th-TH')}</div>
                </div>
              </div>
              {selectedTireData.notes && (
                <div className="mt-3">
                  <span className="text-muted-foreground text-xs">หมายเหตุ:</span>
                  <div className="text-sm">{selectedTireData.notes}</div>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="reason">เหตุผลในการเปลี่ยน</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="เลือกเหตุผลในการเปลี่ยน" />
              </SelectTrigger>
              <SelectContent>
                {replacementReasons.map((reasonOption) => (
                  <SelectItem key={reasonOption.value} value={reasonOption.value}>
                    {reasonOption.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="installation-cost">ค่าติดตั้ง (บาท)</Label>
            <Input
              id="installation-cost"
              type="number"
              placeholder="0"
              value={installationCost}
              onChange={(e) => setInstallationCost(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              ค่าแรงในการถอด-ติดตั้งยาง
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">หมายเหตุ</Label>
            <Textarea
              id="notes"
              placeholder="รายละเอียดเพิ่มเติม..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={!selectedWarehouseTire || !reason}
            className="bg-success hover:bg-success/90 text-success-foreground"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            เปลี่ยนยาง
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Vehicle Card Component
function VehicleCard({ 
  vehicle, 
  isSelected, 
  onClick,
  mobile = false 
}: { 
  vehicle: Vehicle; 
  isSelected: boolean; 
  onClick: () => void;
  mobile?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "p-4 rounded-lg border cursor-pointer transition-all hover:shadow-soft",
        isSelected 
          ? "bg-primary/5 border-primary shadow-soft" 
          : "hover:bg-muted/30"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className={cn("font-semibold", mobile ? "text-base" : "text-sm")}>
              {vehicle.name}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {getVehicleTypeLabel(vehicle.type)} {vehicle.wheelCount} ล้อ
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            {vehicle.licensePlate} • {vehicle.brand} {vehicle.model}
          </p>
          <div className="flex items-center gap-4 text-xs">
            {vehicle.type !== 'TRAILER' && (
              <span className="text-muted-foreground">
                {vehicle.mileage.toLocaleString()} km
              </span>
            )}
            <span className="text-muted-foreground">
              ตรวจล่าสุด: {new Date(vehicle.lastMaintenance).toLocaleDateString('th-TH')}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 ml-2">
          {vehicle.tiresNeedingAttention > 0 ? (
            <Badge variant="destructive" className="text-xs">
              {vehicle.tiresNeedingAttention} ต้องดูแล
            </Badge>
          ) : (
            <Badge className="tire-status-good text-xs">
              ปกติ
            </Badge>
          )}
          <span className="text-xs text-muted-foreground">
            {vehicle.totalTires} ยาง
          </span>
        </div>
      </div>
      
      {mobile && (
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>แตะเพื่อดูรายละเอียด</span>
          <ChevronRight className="w-4 h-4" />
        </div>
      )}
    </div>
  );
}

// History Dialog
function HistoryDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  history 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  history: MaintenanceRecord[];
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="w-5 h-5" />
            ประวัติการบำรุงรักษา
          </DialogTitle>
          <DialogDescription>
            {vehicle.name} - {vehicle.licensePlate} ({getVehicleTypeLabel(vehicle.type)} {vehicle.wheelCount} ล้อ)
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-96 overflow-y-auto space-y-4">
          {history.length > 0 ? (
            history.map((record) => (
              <div key={record.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">
                    {getMaintenanceTypeLabel(record.type)}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {new Date(record.date).toLocaleDateString('th-TH')}
                  </span>
                </div>
                {record.tirePosition && (
                  <p className="text-sm">
                    <strong>ตำแหน่ง:</strong> {record.tirePosition}
                  </p>
                )}
                <p className="text-sm">
                  <strong>ผู้ปฏิบัติงาน:</strong> {record.performedBy}
                </p>
                {record.cost && (
                  <p className="text-sm">
                    <strong>ค่าใช้จ่าย:</strong> ฿{record.cost.toLocaleString()}
                  </p>
                )}
                {record.notes && (
                  <p className="text-sm text-muted-foreground">
                    {record.notes}
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <History className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>ยังไม่มีประวัติการบำรุงรักษา</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>ปิด</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Helper Functions
function getVehicleTypeLabel(type: 'TRUCK' | 'TRAILER' | 'PICKUP'): string {
  const labels = {
    TRUCK: 'รถบรรทุก',
    TRAILER: 'รถพ่วง',
    PICKUP: 'รถกระบะ',
  };
  return labels[type];
}

function getStatusClasses(status: string): string {
  const classes = {
    good: 'tire-status-good',
    warning: 'tire-status-warning',
    critical: 'tire-status-critical',
    empty: 'tire-status-disposed',
  };
  return classes[status as keyof typeof classes] || '';
}

function getStatusText(status: string): string {
  const texts = {
    good: 'สภาพดี',
    warning: 'ต้องตรวจสอบ',
    critical: 'เปลี่ยนด่วน',
    empty: 'ว่าง',
  };
  return texts[status as keyof typeof texts] || status;
}

function getConditionLabel(condition: string): string {
  const labels = {
    EXCELLENT: 'ดีเยี่ยม',
    GOOD: 'ดี',
    FAIR: 'พอใช้',
    POOR: 'แย่',
    DAMAGED: 'เสียหาย'
  };
  return labels[condition as keyof typeof labels] || condition;
}

function getMaintenanceTypeLabel(type: string): string {
  const labels = {
    PRESSURE_CHECK: 'เช็คลมยาง',
    ROTATION: 'สลับยาง',
    PATCH: 'ปะยาง',
    REPLACEMENT: 'เปลี่ยนยาง',
    INSPECTION: 'ตรวจสอบ',
    FLIP: 'กลับหน้ายาง'
  };
  return labels[type as keyof typeof labels] || type;
}