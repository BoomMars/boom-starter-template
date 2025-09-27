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
  rotationPairs?: Array<{
    fromPosition: string;
    toPosition: string;
    fromSerial: string;
    toSerial: string;
  }>;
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

// Enhanced Sample Data with 15+ vehicles for better demo
export const vehicles: Vehicle[] = [
  // 10-wheel trucks (รถสิบล้อ)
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
    name: 'รถสิบล้อ 003',
    type: 'TRUCK',
    licensePlate: 'กค-9876',
    brand: 'Hino',
    model: 'GH 280',
    wheelCount: 10,
    isActive: true,
    totalTires: 10,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-21',
    mileage: 87500
  },
  {
    id: 'truck-004',
    name: 'รถสิบล้อ 004',
    type: 'TRUCK',
    licensePlate: 'กง-2468',
    brand: 'UD Trucks',
    model: 'Quon GK',
    wheelCount: 10,
    isActive: true,
    totalTires: 10,
    tiresNeedingAttention: 3,
    lastMaintenance: '2024-09-15',
    mileage: 156000
  },
  {
    id: 'truck-005',
    name: 'รถสิบล้อ 005',
    type: 'TRUCK',
    licensePlate: 'กจ-1357',
    brand: 'Isuzu',
    model: 'FVZ 280',
    wheelCount: 10,
    isActive: false,
    totalTires: 10,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-10',
    mileage: 203000
  },

  // 6-wheel trucks (รถหกล้อ)
  {
    id: 'truck-006',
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
    id: 'truck-007',
    name: 'รถหกล้อ 002',
    type: 'TRUCK',
    licensePlate: 'กฉ-3333',
    brand: 'Hino',
    model: 'XZU 720',
    wheelCount: 6,
    isActive: true,
    totalTires: 6,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-17',
    mileage: 92000
  },
  {
    id: 'truck-008',
    name: 'รถหกล้อ 003',
    type: 'TRUCK',
    licensePlate: 'กช-5555',
    brand: 'Isuzu',
    model: 'FRR 190',
    wheelCount: 6,
    isActive: true,
    totalTires: 6,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-22',
    mileage: 58000
  },

  // 12-wheel trucks (รถสิบสองล้อ)
  {
    id: 'truck-009',
    name: 'รถสิบสองล้อ 001',
    type: 'TRUCK',
    licensePlate: 'กซ-7777',
    brand: 'Volvo',
    model: 'FH16 750',
    wheelCount: 12,
    isActive: true,
    totalTires: 12,
    tiresNeedingAttention: 2,
    lastMaintenance: '2024-09-16',
    mileage: 142000
  },
  {
    id: 'truck-010',
    name: 'รถสิบสองล้อ 002',
    type: 'TRUCK',
    licensePlate: 'กฌ-8888',
    brand: 'Scania',
    model: 'R730',
    wheelCount: 12,
    isActive: true,
    totalTires: 12,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-19',
    mileage: 118000
  },

  // Trailers (รถพ่วง)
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
  {
    id: 'trailer-002',
    name: 'รถพ่วง 002',
    type: 'TRAILER',
    licensePlate: 'กต-1122',
    brand: 'Schmitz',
    model: 'S.KO Express',
    wheelCount: 12,
    isActive: true,
    totalTires: 12,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-20',
    mileage: 0
  },
  {
    id: 'trailer-003',
    name: 'รถพ่วง 003',
    type: 'TRAILER',
    licensePlate: 'กถ-3344',
    brand: 'Krone',
    model: 'Cool Liner',
    wheelCount: 10,
    isActive: true,
    totalTires: 10,
    tiresNeedingAttention: 2,
    lastMaintenance: '2024-09-14',
    mileage: 0
  },

  // Pickup trucks (รถกระบะ)
  {
    id: 'pickup-001',
    name: 'รถกระบะ 001',
    type: 'PICKUP',
    licensePlate: 'กท-5566',
    brand: 'Toyota',
    model: 'Hilux Revo',
    wheelCount: 4,
    isActive: true,
    totalTires: 4,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-18',
    mileage: 45000
  },
  {
    id: 'pickup-002',
    name: 'รถกระบะ 002',
    type: 'PICKUP',
    licensePlate: 'กธ-7788',
    brand: 'Ford',
    model: 'Ranger Raptor',
    wheelCount: 4,
    isActive: true,
    totalTires: 4,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-16',
    mileage: 38000
  },
  {
    id: 'pickup-003',
    name: 'รถกระบะ 003',
    type: 'PICKUP',
    licensePlate: 'กน-9900',
    brand: 'Isuzu',
    model: 'D-Max V-Cross',
    wheelCount: 4,
    isActive: true,
    totalTires: 4,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-20',
    mileage: 28000
  },

  // Additional specialized vehicles
  {
    id: 'truck-011',
    name: 'รถหัวลาก 001',
    type: 'TRUCK',
    licensePlate: 'กบ-0011',
    brand: 'Mercedes-Benz',
    model: 'Actros 1851',
    wheelCount: 6,
    isActive: true,
    totalTires: 6,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-22',
    mileage: 167000
  },
  {
    id: 'truck-012',
    name: 'รถหัวลาก 002',
    type: 'TRUCK',
    licensePlate: 'กป-2233',
    brand: 'Volvo',
    model: 'FH 460',
    wheelCount: 6,
    isActive: true,
    totalTires: 6,
    tiresNeedingAttention: 1,
    lastMaintenance: '2024-09-17',
    mileage: 201000
  }
];

// Enhanced tire positions with comprehensive data for truck-001 and basic data for others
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
          notes: 'สลับจาก R1 เพื่อการสึกหรอที่เท่ากัน',
          rotationPairs: [
            {
              fromPosition: 'R1',
              toPosition: 'L1',
              fromSerial: 'BR002',
              toSerial: 'BR001'
            }
          ]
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
        ROTATION: {
          id: 'rot-002',
          type: 'ROTATION',
          date: '2024-08-15',
          performedBy: 'ช่างสมชาย',
          cost: 200,
          notes: 'สลับไป L1 เพื่อการสึกหรอที่เท่ากัน',
          rotationPairs: [
            {
              fromPosition: 'R1',
              toPosition: 'L1',
              fromSerial: 'BR002',
              toSerial: 'BR001'
            }
          ]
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
        ROTATION: {
          id: 'rot-003',
          type: 'ROTATION',
          date: '2024-07-20',
          performedBy: 'ช่างสมพงษ์',
          cost: 250,
          notes: 'สลับกับ R2 ตามกำหนดการ',
          rotationPairs: [
            {
              fromPosition: 'L2',
              toPosition: 'R2',
              fromSerial: 'LL003',
              toSerial: 'LL004'
            }
          ]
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
      totalMaintenanceCost: 200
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
        ROTATION: {
          id: 'rot-004',
          type: 'ROTATION',
          date: '2024-07-20',
          performedBy: 'ช่างสมพงษ์',
          cost: 250,
          notes: 'สลับกับ L2 ตามกำหนดการ',
          rotationPairs: [
            {
              fromPosition: 'L2',
              toPosition: 'R2',
              fromSerial: 'LL003',
              toSerial: 'LL004'
            }
          ]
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
      totalMaintenanceCost: 150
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
      totalMaintenanceCost: 300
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
      totalMaintenanceCost: 250
    }
  ],

  // Basic tire data for other vehicles
  'truck-002': generateBasicTirePositions('truck-002', 10, ['good', 'warning']),
  'truck-003': generateBasicTirePositions('truck-003', 10, ['good', 'good']),
  'truck-004': generateBasicTirePositions('truck-004', 10, ['warning', 'critical', 'warning']),
  'truck-005': generateBasicTirePositions('truck-005', 10, ['critical']),
  'truck-006': generateBasicTirePositions('truck-006', 6, ['good']),
  'truck-007': generateBasicTirePositions('truck-007', 6, ['warning']),
  'truck-008': generateBasicTirePositions('truck-008', 6, ['good']),
  'truck-009': generateBasicTirePositions('truck-009', 12, ['warning', 'critical']),
  'truck-010': generateBasicTirePositions('truck-010', 12, ['warning']),
  'trailer-001': generateBasicTirePositions('trailer-001', 12, ['warning']),
  'trailer-002': generateBasicTirePositions('trailer-002', 12, ['good']),
  'trailer-003': generateBasicTirePositions('trailer-003', 10, ['warning', 'critical']),
  'pickup-001': generateBasicTirePositions('pickup-001', 4, ['good'], true),
  'pickup-002': generateBasicTirePositions('pickup-002', 4, ['warning'], true),
  'pickup-003': generateBasicTirePositions('pickup-003', 4, ['good'], true),
  'truck-011': generateBasicTirePositions('truck-011', 6, ['good']),
  'truck-012': generateBasicTirePositions('truck-012', 6, ['warning'])
};

// Helper function to generate basic tire positions for demo vehicles
function generateBasicTirePositions(
  vehicleId: string, 
  wheelCount: number, 
  problemStatuses: string[], 
  isPickup: boolean = false
): TirePosition[] {
  const positions: TirePosition[] = [];
  const brands = ['Bridgestone', 'LingLong', 'Michelin', 'Dunlop'];
  const sizes = isPickup ? ['265/65R17', '255/70R16'] : ['11R', '295/80', '900', '1000'];
  
  // Generate position codes based on wheel count
  const positionCodes = generatePositionCodes(wheelCount, isPickup);
  
  let problemIndex = 0;
  
  positionCodes.forEach((posCode, index) => {
    const brand = brands[index % brands.length];
    const size = sizes[index % sizes.length];
    const serialBase = brand.substring(0, 2).toUpperCase() + vehicleId.slice(-3);
    
    // Determine status
    let status: 'good' | 'warning' | 'critical' | 'empty' = 'good';
    if (problemIndex < problemStatuses.length) {
      status = problemStatuses[problemIndex] as any;
      problemIndex++;
    }
    
    // Calculate axle and inner tire info
    const axleInfo = calculateAxleInfo(posCode, wheelCount, isPickup);
    
    // Add rotation history for some tires
    const hasRotationHistory = Math.random() > 0.7; // 30% chance
    let maintenanceHistory: any = {};
    
    if (hasRotationHistory) {
      maintenanceHistory.ROTATION = {
        id: `rot-${vehicleId}-${index}`,
        type: 'ROTATION',
        date: generateRandomDate(),
        performedBy: 'ช่างสมชาย',
        cost: Math.floor(Math.random() * 200) + 100,
        notes: 'สลับยางตามกำหนดการบำรุงรักษา'
      };
    }
    
    positions.push({
      pos: posCode,
      status,
      serial: `${serialBase}${String(index + 1).padStart(2, '0')}`,
      brand,
      size,
      age: `${Math.floor(Math.random() * 18) + 1} เดือน`,
      type: axleInfo.axleNumber === 1 ? 'FRONT' : 'REAR',
      condition: status === 'critical' ? 'ต้องเปลี่ยน' : status === 'warning' ? 'ปานกลาง' : 'ดี',
      mileage: Math.floor(Math.random() * 50000) + 10000,
      installDate: generateRandomDate(),
      lastCheck: '2024-09-20',
      axleNumber: axleInfo.axleNumber,
      isInnerTire: axleInfo.isInnerTire,
      purchasePrice: brand === 'Bridgestone' ? 12500 : brand === 'Michelin' ? 15000 : 8500,
      totalMaintenanceCost: Math.floor(Math.random() * 1000),
      maintenanceHistory: Object.keys(maintenanceHistory).length > 0 ? maintenanceHistory : undefined
    });
  });
  
  return positions;
}

// Generate position codes based on vehicle type
function generatePositionCodes(wheelCount: number, isPickup: boolean): string[] {
  if (isPickup) {
    return ['FL', 'FR', 'RL', 'RR'];
  }
  
  const codes: string[] = [];
  
  switch (wheelCount) {
    case 4:
      return ['L1', 'R1', 'L2', 'R2'];
    
    case 6:
      return ['L1', 'R1', 'L2', 'L3', 'R2', 'R3'];
    
    case 10:
      return ['L1', 'R1', 'L2', 'L3', 'R2', 'R3', 'L4', 'L5', 'R4', 'R5'];
    
    case 12:
      return ['L1', 'R1', 'L2', 'R2', 'L3', 'L4', 'R3', 'R4', 'L5', 'L6', 'R5', 'R6'];
    
    default:
      return ['L1', 'R1'];
  }
}

// Calculate axle number and inner tire status
function calculateAxleInfo(posCode: string, wheelCount: number, isPickup: boolean) {
  if (isPickup) {
    return {
      axleNumber: posCode.includes('F') ? 1 : 2,
      isInnerTire: false
    };
  }
  
  const number = parseInt(posCode.slice(1));
  
  if (wheelCount === 6) {
    return {
      axleNumber: number <= 1 ? 1 : 2,
      isInnerTire: number === 3 || number === 3 // L3, R3 are inner tires for 6-wheel
    };
  }
  
  if (wheelCount === 10) {
    return {
      axleNumber: number <= 1 ? 1 : number <= 3 ? 2 : 3,
      isInnerTire: number === 3 || number === 5 // L3, L5, R3, R5 are inner tires
    };
  }
  
  if (wheelCount === 12) {
    return {
      axleNumber: number <= 2 ? number : number <= 4 ? 3 : 4,
      isInnerTire: number === 4 || number === 6 // L4, L6, R4, R6 are inner tires
    };
  }
  
  return {
    axleNumber: number <= 1 ? 1 : 2,
    isInnerTire: false
  };
}

// Generate random date within last year
function generateRandomDate(): string {
  const start = new Date(2023, 0, 1);
  const end = new Date(2024, 8, 1);
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
}

// Enhanced warehouse tires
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
  },
  {
    id: 'wh-006',
    serialNumber: 'BR103',
    brand: 'Bridgestone',
    size: '900',
    condition: 'EXCELLENT',
    purchasePrice: 11000,
    purchaseDate: '2024-09-05',
    location: 'คลัง A-1',
    notes: 'ยางสิบล้อ ใหม่'
  },
  {
    id: 'wh-007',
    serialNumber: 'DN501',
    brand: 'Dunlop',
    size: '11R',
    condition: 'GOOD',
    purchasePrice: 9500,
    purchaseDate: '2024-08-30',
    location: 'คลัง B-2',
    notes: 'ยางคุณภาพดี'
  },
  {
    id: 'wh-008',
    serialNumber: 'MC402',
    brand: 'Michelin',
    size: '265/65R17',
    condition: 'EXCELLENT',
    purchasePrice: 6500,
    purchaseDate: '2024-09-12',
    location: 'คลัง C-1',
    notes: 'ยางกระบะ พรีเมียม'
  }
];

// Enhanced maintenance history with more records including tire rotations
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
    {
      id: '3',
      type: 'ROTATION',
      date: '2024-08-15',
      performedBy: 'ช่างสมชาย',
      cost: 400,
      notes: 'สลับยางหน้า L1 ↔ R1 เพื่อการสึกหรอที่เท่ากัน',
      rotationPairs: [
        {
          fromPosition: 'L1',
          toPosition: 'R1',
          fromSerial: 'BR001',
          toSerial: 'BR002'
        }
      ]
    },
    {
      id: '4',
      type: 'REPLACEMENT',
      date: '2024-09-15',
      performedBy: 'ช่างสมพงษ์',
      cost: 8500,
      notes: 'เปลี่ยนยาง L4 เนื่องจากสึกหรอ',
      tirePosition: 'L4'
    },
    {
      id: '5',
      type: 'ROTATION',
      date: '2024-07-20',
      performedBy: 'ช่างสมพงษ์',
      cost: 500,
      notes: 'สลับยางหลังเพลา 2: L2 ↔ R2 และ L3 ↔ R3',
      rotationPairs: [
        {
          fromPosition: 'L2',
          toPosition: 'R2',
          fromSerial: 'LL003',
          toSerial: 'LL004'
        },
        {
          fromPosition: 'L3',
          toPosition: 'R3',
          fromSerial: 'LL005',
          toSerial: 'LL006'
        }
      ]
    },
    {
      id: '6',
      type: 'INSPECTION',
      date: '2024-09-10',
      performedBy: 'ช่างมานะ',
      notes: 'ตรวจสอบยางทั้งหมด - พบ L4, R4 ต้องเปลี่ยน'
    }
  ],
  'truck-002': [
    {
      id: '7',
      type: 'PRESSURE_CHECK',
      date: '2024-09-18',
      performedBy: 'ช่างสมพงษ์',
      notes: 'เช็คลมยาง - ปกติ'
    },
    {
      id: '8',
      type: 'ROTATION',
      date: '2024-08-10',
      performedBy: 'ช่างสมชาย',
      cost: 450,
      notes: 'สลับยางตามกำหนดการ 15,000 km',
      rotationPairs: [
        {
          fromPosition: 'L2',
          toPosition: 'L4',
          fromSerial: 'LL120',
          toSerial: 'LL122'
        },
        {
          fromPosition: 'R2',
          toPosition: 'R4',
          fromSerial: 'LL121',
          toSerial: 'LL123'
        }
      ]
    }
  ],
  'truck-004': [
    {
      id: '9',
      type: 'INSPECTION',
      date: '2024-09-15',
      performedBy: 'ช่างสมชาย',
      notes: 'พบยาง 3 เส้นต้องการความสนใจ'
    },
    {
      id: '10',
      type: 'ROTATION',
      date: '2024-07-15',
      performedBy: 'ช่างประยุทธ',
      cost: 600,
      notes: 'สลับยางครั้งใหญ่ - ทั้งรถ',
      rotationPairs: [
        {
          fromPosition: 'L1',
          toPosition: 'R1',
          fromSerial: 'UD001',
          toSerial: 'UD002'
        },
        {
          fromPosition: 'L2',
          toPosition: 'L4',
          fromSerial: 'UD003',
          toSerial: 'UD007'
        },
        {
          fromPosition: 'R2',
          toPosition: 'R4',
          fromSerial: 'UD004',
          toSerial: 'UD008'
        }
      ]
    }
  ]
};