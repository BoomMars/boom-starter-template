// components/vehicles/mockData.ts

// Types
export interface Vehicle {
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

export interface MaintenanceRecord {
  id: string;
  type: 'PRESSURE_CHECK' | 'ROTATION' | 'PATCH' | 'REPLACEMENT' | 'INSPECTION' | 'FLIP';
  date: string;
  performedBy: string;
  cost?: number;
  notes?: string;
  tirePosition?: string;
}

export interface TirePosition {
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
  maintenanceHistory?: {
    PRESSURE_CHECK?: MaintenanceRecord;
    ROTATION?: MaintenanceRecord;
    PATCH?: MaintenanceRecord;
    REPLACEMENT?: MaintenanceRecord;
    INSPECTION?: MaintenanceRecord;
    FLIP?: MaintenanceRecord;
  };
}

export interface WarehouseTire {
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

// Enhanced Sample Data with maintenance history
export const vehicles: Vehicle[] = [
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
export const tirePositions: Record<string, TirePosition[]> = {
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
    // Additional tire positions for truck-003 can be added here
  ]
};

// Warehouse tires for replacement selection
export const warehouseTires: WarehouseTire[] = [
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

export const maintenanceHistory: Record<string, MaintenanceRecord[]> = {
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
  ]
};