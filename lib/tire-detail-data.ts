// lib/tire-detail-data.ts

// Enhanced Types for Tire Detail Management
export interface TireDetailData {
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
  documents: TireDocument[];
  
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

export interface MaintenanceRecord {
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

export interface TireDocument {
  id: string;
  name: string;
  type: 'INVOICE' | 'WARRANTY' | 'INSPECTION_REPORT' | 'PHOTO' | 'CERTIFICATE';
  url: string;
  uploadDate: string;
  size: number;
}

// Comprehensive Mock Data for Different Tire Types
export const mockTireData: Record<string, TireDetailData> = {
  'BR001': {
    id: 'tire-001',
    serialNumber: 'BR001',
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
    
    images: [
      '/api/placeholder/tire-front.jpg',
      '/api/placeholder/tire-side.jpg',
      '/api/placeholder/tire-tread.jpg'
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
  },

  'LL003': {
    id: 'tire-002',
    serialNumber: 'LL003',
    brand: 'LingLong',
    size: '11R22.5',
    tireType: 'ยางหลัง',
    pattern: 'LLF02',
    
    status: 'IN_USE',
    condition: 'FAIR',
    
    purchaseDate: '2023-07-10',
    purchasePrice: 8500,
    supplierId: 'sup-002',
    supplierName: 'ห้างยางใหญ่',
    supplierContact: '089-765-4321',
    purchasedBy: 'คุณประยุทธ สุขใส',
    invoiceNumber: 'INV-2023-0710-045',
    
    currentLocation: 'รถสิบล้อ 001',
    warehouseSection: 'A-2',
    currentVehicle: {
      id: 'truck-001',
      name: 'รถสิบล้อ 001',
      licensePlate: 'กข-1234',
      position: 'L2'
    },
    
    totalMileage: 35000,
    installDate: '2023-07-11',
    installationCost: 400,
    totalMaintenanceCost: 850,
    
    specifications: {
      loadIndex: '146',
      speedRating: 'L',
      constructionType: 'Radial',
      sidewallType: 'Steel Belted',
      treadDepthNew: 12.8,
      currentTreadDepth: 7.2,
      maxPressure: 115,
      weight: 62.0,
      dotCode: 'DOT 2MCX PJW2 2823',
      manufactureDate: '2023-07-05'
    },
    
    maintenanceHistory: [
      {
        id: 'maint-005',
        type: 'PATCH',
        date: '2024-09-18',
        performedBy: 'ช่างสมชาย',
        cost: 350,
        mileage: 35000,
        notes: 'ปะรอยแทงเล็กจากตะปู',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001'
      },
      {
        id: 'maint-006',
        type: 'PRESSURE_CHECK',
        date: '2024-09-18',
        performedBy: 'ช่างสมชาย',
        cost: 0,
        mileage: 35000,
        notes: 'ลมต่ำ เติมแล้ว 115 PSI',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001',
        pressureBefore: 100,
        pressureAfter: 115
      },
      {
        id: 'maint-007',
        type: 'ROTATION',
        date: '2024-07-20',
        performedBy: 'ช่างสมพงษ์',
        cost: 250,
        mileage: 30000,
        notes: 'สลับกับ R2 ตามกำหนดการ',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001',
        beforeCondition: 'L2',
        afterCondition: 'R2'
      },
      {
        id: 'maint-008',
        type: 'INSPECTION',
        date: '2024-06-15',
        performedBy: 'ช่างมานะ',
        cost: 0,
        mileage: 28000,
        notes: 'พบการสึกหรอไม่สม่ำเสมอ แนะนำติดตาม',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001',
        treadDepthBefore: 8.5,
        treadDepthAfter: 7.2
      },
      {
        id: 'maint-009',
        type: 'ALIGNMENT',
        date: '2024-04-10',
        performedBy: 'ช่างประยุทธ',
        cost: 250,
        mileage: 25000,
        notes: 'ปรับแนวล้อเพื่อลดการสึกหรอผิดปกติ',
        vehicleId: 'truck-001',
        vehicleName: 'รถสิบล้อ 001'
      }
    ],
    
    images: [
      '/api/placeholder/tire-worn.jpg',
      '/api/placeholder/tire-patch.jpg'
    ],
    
    documents: [
      {
        id: 'doc-003',
        name: 'ใบกำกับภาษี INV-2023-0710-045',
        type: 'INVOICE',
        url: '/documents/invoice-002.pdf',
        uploadDate: '2023-07-10',
        size: 890000
      },
      {
        id: 'doc-004',
        name: 'รายงานการปะยาง ก.ย. 2024',
        type: 'INSPECTION_REPORT',
        url: '/documents/patch-report-001.pdf',
        uploadDate: '2024-09-18',
        size: 256000
      }
    ],
    
    analytics: {
      costPerKm: 0.27,
      projectedLifespan: 75000,
      performanceRating: 'AVERAGE',
      replacementRecommendation: 'SOON'
    },
    
    createdAt: '2023-07-10',
    updatedAt: '2024-09-18',
    lastInspectionDate: '2024-06-15',
    notes: 'ยางมีการสึกหรอไม่สม่ำเสมอ ต้องติดตาม อาจต้องเปลี่ยนในเร็วๆ นี้'
  },

  'MC008': {
    id: 'tire-003',
    serialNumber: 'MC008',
    brand: 'Michelin',
    size: '295/80R22.5',
    tireType: 'ยางเทรลเลอร์',
    pattern: 'XDA2+',
    
    status: 'WAREHOUSE',
    condition: 'EXCELLENT',
    
    purchaseDate: '2024-09-15',
    purchasePrice: 15000,
    supplierId: 'sup-003',
    supplierName: 'มิชลิน ออโต้เซ็นเตอร์',
    supplierContact: '02-456-7890',
    purchasedBy: 'คุณสมหญิง รักดี',
    invoiceNumber: 'INV-2024-0915-078',
    
    currentLocation: 'คลังสินค้า A',
    warehouseSection: 'B-1',
    
    totalMileage: 0,
    installationCost: 0,
    totalMaintenanceCost: 0,
    
    specifications: {
      loadIndex: '152',
      speedRating: 'L',
      constructionType: 'Radial',
      sidewallType: 'Steel Belted Radial',
      treadDepthNew: 15.2,
      currentTreadDepth: 15.2,
      maxPressure: 125,
      weight: 72.5,
      dotCode: 'DOT H8JB X9R2 3524',
      manufactureDate: '2024-08-30'
    },
    
    maintenanceHistory: [
      {
        id: 'maint-010',
        type: 'INSPECTION',
        date: '2024-09-15',
        performedBy: 'ช่างสมพงษ์',
        cost: 0,
        notes: 'ตรวจสอบเบื้องต้นเมื่อรับเข้าคลัง - สภาพใหม่ดีเยี่ยม'
      }
    ],
    
    images: [
      '/api/placeholder/tire-new.jpg',
      '/api/placeholder/tire-premium.jpg'
    ],
    
    documents: [
      {
        id: 'doc-005',
        name: 'ใบกำกับภาษี INV-2024-0915-078',
        type: 'INVOICE',
        url: '/documents/invoice-003.pdf',
        uploadDate: '2024-09-15',
        size: 1200000
      },
      {
        id: 'doc-006',
        name: 'ใบรับประกัน Michelin 5 ปี',
        type: 'WARRANTY',
        url: '/documents/warranty-michelin.pdf',
        uploadDate: '2024-09-15',
        size: 450000
      },
      {
        id: 'doc-007',
        name: 'Certificate of Quality',
        type: 'CERTIFICATE',
        url: '/documents/quality-cert.pdf',
        uploadDate: '2024-09-15',
        size: 680000
      }
    ],
    
    analytics: {
      costPerKm: 0.0, // ยังไม่ได้ใช้งาน
      projectedLifespan: 120000,
      performanceRating: 'EXCELLENT',
      replacementRecommendation: 'GOOD'
    },
    
    createdAt: '2024-09-15',
    updatedAt: '2024-09-15',
    notes: 'ยางพรีเมียมใหม่ จากมิชลิน เก็บไว้สำหรับรถเทรลเลอร์หรือรถหัวลาก'
  },

  'BR105': {
    id: 'tire-004',
    serialNumber: 'BR105',
    brand: 'Bridgestone',
    size: '295/80R22.5',
    tireType: 'ยางเทรลเลอร์',
    pattern: 'R184',
    
    status: 'DISPOSED',
    condition: 'DAMAGED',
    
    purchaseDate: '2022-05-10',
    purchasePrice: 9800,
    supplierId: 'sup-001',
    supplierName: 'ร้านยางประเสริฐ',
    supplierContact: '081-234-5678',
    purchasedBy: 'คุณสมชาย ใจดี',
    invoiceNumber: 'INV-2022-0510-025',
    
    currentLocation: 'ทิ้งแล้ว',
    warehouseSection: 'N/A',
    
    totalMileage: 85000,
    installDate: '2022-05-12',
    installationCost: 450,
    totalMaintenanceCost: 1850,
    
    salePrice: 1500,
    saleDate: '2024-09-01',
    soldTo: 'ร้านยางมือสอง บางบัวทอง',
    
    specifications: {
      loadIndex: '152',
      speedRating: 'L',
      constructionType: 'Radial',
      sidewallType: 'Steel Belted',
      treadDepthNew: 14.5,
      currentTreadDepth: 2.1,
      maxPressure: 120,
      weight: 68.0,
      dotCode: 'DOT JNYB VOR2 1822',
      manufactureDate: '2022-04-28'
    },
    
    maintenanceHistory: [
      {
        id: 'maint-011',
        type: 'REPLACEMENT',
        date: '2024-09-01',
        performedBy: 'ช่างสมชาย',
        cost: 0,
        mileage: 85000,
        notes: 'ถอดออกเนื่องจากสึกหรอเกินกำหนด ขายให้ร้านยางมือสอง',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001'
      },
      {
        id: 'maint-012',
        type: 'INSPECTION',
        date: '2024-08-25',
        performedBy: 'ช่างสมพงษ์',
        cost: 0,
        mileage: 85000,
        notes: 'พบการสึกหรอมากจนถึงเหล็กเสริม ต้องเปลี่ยนทันที',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001',
        treadDepthBefore: 2.5,
        treadDepthAfter: 2.1
      },
      {
        id: 'maint-013',
        type: 'PATCH',
        date: '2024-06-10',
        performedBy: 'ช่างมานะ',
        cost: 400,
        mileage: 80000,
        notes: 'ปะรอยแทงขนาดใหญ่ จากซากยางระเบิด',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001'
      },
      {
        id: 'maint-014',
        type: 'ROTATION',
        date: '2024-01-15',
        performedBy: 'ช่างสมชาย',
        cost: 300,
        mileage: 65000,
        notes: 'สลับตำแหน่งครั้งสุดท้าย',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001',
        beforeCondition: 'L3',
        afterCondition: 'R4'
      },
      {
        id: 'maint-015',
        type: 'PATCH',
        date: '2023-09-20',
        performedBy: 'ช่างประยุทธ',
        cost: 350,
        mileage: 55000,
        notes: 'ปะรอยแทงจากตะปู',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001'
      },
      {
        id: 'maint-016',
        type: 'BALANCING',
        date: '2023-03-10',
        performedBy: 'ช่างมานะ',
        cost: 200,
        mileage: 40000,
        notes: 'ปรับสมดุลเนื่องจากสั่นสะเทือน',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001'
      },
      {
        id: 'maint-017',
        type: 'ROTATION',
        date: '2022-11-25',
        performedBy: 'ช่างสมชาย',
        cost: 250,
        mileage: 25000,
        notes: 'สลับตำแหน่งตามกำหนดการ',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001',
        beforeCondition: 'R3',
        afterCondition: 'L3'
      },
      {
        id: 'maint-018',
        type: 'INSPECTION',
        date: '2022-08-15',
        performedBy: 'ช่างสมพงษ์',
        cost: 0,
        mileage: 15000,
        notes: 'ตรวจสอบหลังใช้งาน 3 เดือน สภาพดี',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001',
        treadDepthBefore: 13.2,
        treadDepthAfter: 12.8
      },
      {
        id: 'maint-019',
        type: 'BALANCING',
        date: '2022-05-12',
        performedBy: 'ช่างมานะ',
        cost: 150,
        mileage: 0,
        notes: 'ปรับสมดุลหลังติดตั้ง',
        vehicleId: 'trailer-001',
        vehicleName: 'รถพ่วง 001'
      }
    ],
    
    images: [
      '/api/placeholder/tire-damaged.jpg',
      '/api/placeholder/tire-worn-out.jpg',
      '/api/placeholder/tire-patches.jpg'
    ],
    
    documents: [
      {
        id: 'doc-008',
        name: 'ใบกำกับภาษี INV-2022-0510-025',
        type: 'INVOICE',
        url: '/documents/invoice-004.pdf',
        uploadDate: '2022-05-10',
        size: 945000
      },
      {
        id: 'doc-009',
        name: 'รายงานการตรวจสอบสุดท้าย',
        type: 'INSPECTION_REPORT',
        url: '/documents/final-inspection.pdf',
        uploadDate: '2024-08-25',
        size: 380000
      },
      {
        id: 'doc-010',
        name: 'ใบเสร็จการขาย - ร้านยางมือสอง',
        type: 'INVOICE',
        url: '/documents/sale-receipt.pdf',
        uploadDate: '2024-09-01',
        size: 156000
      }
    ],
    
    analytics: {
      costPerKm: 0.14,
      projectedLifespan: 80000,
      performanceRating: 'POOR',
      replacementRecommendation: 'IMMEDIATE' // แม้จะทิ้งแล้วก็ตาม
    },
    
    createdAt: '2022-05-10',
    updatedAt: '2024-09-01',
    lastInspectionDate: '2024-08-25',
    notes: 'ยางที่ใช้งานครบวงจรแล้ว มีประวัติการซ่อมแซมหลายครั้ง สุดท้ายขายให้ร้านยางมือสองเมื่อสึกหรอเกินกำหนด'
  },

  'DN501': {
    id: 'tire-005',
    serialNumber: 'DN501',
    brand: 'Dunlop',
    size: '265/70R19.5',
    tireType: 'ยางรถกระบะบรรทุก',
    pattern: 'SP670',
    
    status: 'IN_USE',
    condition: 'GOOD',
    
    purchaseDate: '2024-08-30',
    purchasePrice: 9500,
    supplierId: 'sup-004',
    supplierName: 'ดันลอป เซอร์วิส เซ็นเตอร์',
    supplierContact: '02-987-6543',
    purchasedBy: 'คุณประยุทธ สุขใส',
    invoiceNumber: 'INV-2024-0830-125',
    
    currentLocation: 'รถกระบะ 001',
    warehouseSection: 'C-1',
    currentVehicle: {
      id: 'pickup-001',
      name: 'รถกระบะ 001',
      licensePlate: 'กท-5566',
      position: 'FL'
    },
    
    totalMileage: 8500,
    installDate: '2024-08-31',
    installationCost: 300,
    totalMaintenanceCost: 0,
    
    specifications: {
      loadIndex: '110',
      speedRating: 'S',
      constructionType: 'Radial',
      sidewallType: 'Steel Belted',
      treadDepthNew: 10.5,
      currentTreadDepth: 9.8,
      maxPressure: 80,
      weight: 28.5,
      dotCode: 'DOT 4BCX YHT2 3424',
      manufactureDate: '2024-08-20'
    },
    
    maintenanceHistory: [
      {
        id: 'maint-020',
        type: 'PRESSURE_CHECK',
        date: '2024-09-20',
        performedBy: 'ช่างสมชาย',
        cost: 0,
        mileage: 8500,
        notes: 'เช็คลมยาง - ปกติ 35 PSI',
        vehicleId: 'pickup-001',
        vehicleName: 'รถกระบะ 001',
        pressureBefore: 32,
        pressureAfter: 35
      },
      {
        id: 'maint-021',
        type: 'INSPECTION',
        date: '2024-09-15',
        performedBy: 'ช่างสมพงษ์',
        cost: 0,
        mileage: 8000,
        notes: 'ตรวจสอบหลังใช้งาน 2 สัปดาห์ สภาพดี',
        vehicleId: 'pickup-001',
        vehicleName: 'รถกระบะ 001',
        treadDepthBefore: 10.2,
        treadDepthAfter: 9.8
      },
      {
        id: 'maint-022',
        type: 'BALANCING',
        date: '2024-08-31',
        performedBy: 'ช่างมานะ',
        cost: 0, // รวมในค่าติดตั้ง
        mileage: 0,
        notes: 'ปรับสมดุลหลังติดตั้ง รวมในค่าติดตั้ง',
        vehicleId: 'pickup-001',
        vehicleName: 'รถกระบะ 001'
      }
    ],
    
    images: [
      '/api/placeholder/pickup-tire.jpg',
      '/api/placeholder/tire-tread-new.jpg'
    ],
    
    documents: [
      {
        id: 'doc-011',
        name: 'ใบกำกับภาษี INV-2024-0830-125',
        type: 'INVOICE',
        url: '/documents/invoice-005.pdf',
        uploadDate: '2024-08-30',
        size: 780000
      },
      {
        id: 'doc-012',
        name: 'ใบรับประกัน Dunlop 3 ปี',
        type: 'WARRANTY',
        url: '/documents/warranty-dunlop.pdf',
        uploadDate: '2024-08-30',
        size: 320000
      }
    ],
    
    analytics: {
      costPerKm: 1.15,
      projectedLifespan: 60000,
      performanceRating: 'GOOD',
      replacementRecommendation: 'GOOD'
    },
    
    createdAt: '2024-08-30',
    updatedAt: '2024-09-20',
    lastInspectionDate: '2024-09-15',
    notes: 'ยางรถกระบะใหม่ เพิ่งติดตั้ง ใช้งานปกติ'
  }
};

// Helper functions for tire detail operations
export const getTireDetailById = (serialNumber: string): TireDetailData | null => {
  return mockTireData[serialNumber] || null;
};

export const getAllTireSerials = (): string[] => {
  return Object.keys(mockTireData);
};

export const getTiresByStatus = (status: TireDetailData['status']): TireDetailData[] => {
  return Object.values(mockTireData).filter(tire => tire.status === status);
};

export const getTiresByBrand = (brand: string): TireDetailData[] => {
  return Object.values(mockTireData).filter(tire => tire.brand === brand);
};

export const calculateTotalValue = (): number => {
  return Object.values(mockTireData).reduce((total, tire) => {
    return total + tire.purchasePrice + (tire.installationCost || 0) + tire.totalMaintenanceCost;
  }, 0);
};

export const getTireMaintenanceSummary = (serialNumber: string) => {
  const tire = getTireDetailById(serialNumber);
  if (!tire) return null;
  
  const maintenanceHistory = tire.maintenanceHistory;
  const totalCost = maintenanceHistory.reduce((sum, record) => sum + record.cost, 0);
  const lastMaintenance = maintenanceHistory[0]; // Assuming sorted by date desc
  
  return {
    totalMaintenanceCount: maintenanceHistory.length,
    totalMaintenanceCost: totalCost,
    lastMaintenanceDate: lastMaintenance?.date,
    lastMaintenanceType: lastMaintenance?.type,
    averageCostPerMaintenance: totalCost / maintenanceHistory.length || 0
  };
};