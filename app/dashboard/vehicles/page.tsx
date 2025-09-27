// app/dashboard/vehicles/page.tsx

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Home
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TireStatusLegend, VehicleVisualization } from "@/components/vehicles/VehicleVisualization";
import { useIsMobile } from "@/hooks/use-mobile";

// Types
interface Vehicle {
  id: string;
  name: string;
  type: 'TRUCK' | 'TRAILER' | 'PICKUP';
  licensePlate: string;
  brand: string;
  model: string;
  wheelCount: number; // 4, 6, 10, 12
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
}

interface MaintenanceRecord {
  id: string;
  type: 'PRESSURE_CHECK' | 'ROTATION' | 'PATCH' | 'REPLACEMENT' | 'INSPECTION';
  date: string;
  performedBy: string;
  cost?: number;
  notes?: string;
  tirePosition?: string;
}

// Mobile stepper steps
type MobileStep = 'vehicles' | 'visualization' | 'tire-detail';

// Updated Sample Data with more vehicle types including trailers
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
    id: 'truck-004',
    name: 'รถสิบสองล้อ 001',
    type: 'TRUCK',
    licensePlate: 'กจ-2222',
    brand: 'Hino',
    model: 'GH 280',
    wheelCount: 12,
    isActive: true,
    totalTires: 12,
    tiresNeedingAttention: 3,
    lastMaintenance: '2024-09-17',
    mileage: 156000
  },
  {
    id: 'pickup-001',
    name: 'รถกระบะ 001',
    type: 'PICKUP',
    licensePlate: 'มน-1111',
    brand: 'Toyota',
    model: 'Hilux Revo',
    wheelCount: 4,
    isActive: true,
    totalTires: 4,
    tiresNeedingAttention: 0,
    lastMaintenance: '2024-09-22',
    mileage: 45000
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
    mileage: 0 // Trailers don't have engines
  },
  {
    id: 'trailer-002',
    name: 'รถพ่วง 002',
    type: 'TRAILER',
    licensePlate: 'กด-8888',
    brand: 'Custom',
    model: 'Full-Trailer',
    wheelCount: 10,
    isActive: true,
    totalTires: 10,
    tiresNeedingAttention: 2,
    lastMaintenance: '2024-09-16',
    mileage: 0
  },
];

// Updated tire positions with trailers
const tirePositions: Record<string, TirePosition[]> = {
  'truck-001': [
    // Front axle
    { pos: 'L1', status: 'good', serial: 'BR001', brand: 'Bridgestone', size: '11R', age: '6 เดือน', type: 'FRONT', condition: 'ดีเยี่ยม', mileage: 15000, installDate: '2024-03-15', lastCheck: '2024-09-20', axleNumber: 1, isInnerTire: false },
    { pos: 'R1', status: 'good', serial: 'BR002', brand: 'Bridgestone', size: '11R', age: '6 เดือน', type: 'FRONT', condition: 'ดีเยี่ยม', mileage: 15000, installDate: '2024-03-15', lastCheck: '2024-09-20', axleNumber: 1, isInnerTire: false },
    
    // Rear axle 1 - dual tires
    { pos: 'L2', status: 'warning', serial: 'LL003', brand: 'LingLong', size: '11R', age: '14 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 35000, installDate: '2023-07-10', lastCheck: '2024-09-18', axleNumber: 2, isInnerTire: false },
    { pos: 'L3', status: 'good', serial: 'LL005', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 20000, installDate: '2024-01-15', lastCheck: '2024-09-20', axleNumber: 2, isInnerTire: true },
    { pos: 'R2', status: 'warning', serial: 'LL004', brand: 'LingLong', size: '11R', age: '14 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 35000, installDate: '2023-07-10', lastCheck: '2024-09-18', axleNumber: 2, isInnerTire: false },
    { pos: 'R3', status: 'good', serial: 'LL006', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 20000, installDate: '2024-01-15', lastCheck: '2024-09-20', axleNumber: 2, isInnerTire: true },
    
    // Rear axle 2 - dual tires
    { pos: 'L4', status: 'critical', serial: 'LL007', brand: 'LingLong', size: '11R', age: '18 เดือน', type: 'REAR', condition: 'ต้องเปลี่ยน', mileage: 45000, installDate: '2023-03-10', lastCheck: '2024-09-15', axleNumber: 3, isInnerTire: false },
    { pos: 'L5', status: 'good', serial: 'BR009', brand: 'Bridgestone', size: '11R', age: '10 เดือน', type: 'REAR', condition: 'ดี', mileage: 25000, installDate: '2023-11-20', lastCheck: '2024-09-20', axleNumber: 3, isInnerTire: true },
    { pos: 'R4', status: 'critical', serial: 'LL008', brand: 'LingLong', size: '11R', age: '18 เดือน', type: 'REAR', condition: 'ต้องเปลี่ยน', mileage: 45000, installDate: '2023-03-10', lastCheck: '2024-09-15', axleNumber: 3, isInnerTire: false },
    { pos: 'R5', status: 'good', serial: 'BR010', brand: 'Bridgestone', size: '11R', age: '10 เดือน', type: 'REAR', condition: 'ดี', mileage: 25000, installDate: '2023-11-20', lastCheck: '2024-09-20', axleNumber: 3, isInnerTire: true },
  ],
  'truck-003': [
    // 6-wheel truck positions
    { pos: 'L1', status: 'good', serial: 'BR201', brand: 'Bridgestone', size: '11R', age: '4 เดือน', type: 'FRONT', condition: 'ดีเยี่ยม', mileage: 8000, installDate: '2024-05-15', lastCheck: '2024-09-19', axleNumber: 1, isInnerTire: false },
    { pos: 'R1', status: 'good', serial: 'BR202', brand: 'Bridgestone', size: '11R', age: '4 เดือน', type: 'FRONT', condition: 'ดีเยี่ยม', mileage: 8000, installDate: '2024-05-15', lastCheck: '2024-09-19', axleNumber: 1, isInnerTire: false },
    { pos: 'L2', status: 'good', serial: 'LL203', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-01-20', lastCheck: '2024-09-19', axleNumber: 2, isInnerTire: false },
    { pos: 'L3', status: 'good', serial: 'LL204', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-01-20', lastCheck: '2024-09-19', axleNumber: 2, isInnerTire: true },
    { pos: 'R2', status: 'good', serial: 'LL205', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-01-20', lastCheck: '2024-09-19', axleNumber: 2, isInnerTire: false },
    { pos: 'R3', status: 'good', serial: 'LL206', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-01-20', lastCheck: '2024-09-19', axleNumber: 2, isInnerTire: true },
  ],
  'truck-004': [
    // 12-wheel truck positions
    { pos: 'L1', status: 'good', serial: 'BR301', brand: 'Bridgestone', size: '11R', age: '3 เดือน', type: 'FRONT', condition: 'ใหม่', mileage: 5000, installDate: '2024-06-15', lastCheck: '2024-09-17', axleNumber: 1, isInnerTire: false },
    { pos: 'R1', status: 'good', serial: 'BR302', brand: 'Bridgestone', size: '11R', age: '3 เดือน', type: 'FRONT', condition: 'ใหม่', mileage: 5000, installDate: '2024-06-15', lastCheck: '2024-09-17', axleNumber: 1, isInnerTire: false },
    { pos: 'L2', status: 'good', serial: 'BR303', brand: 'Bridgestone', size: '11R', age: '3 เดือน', type: 'FRONT', condition: 'ใหม่', mileage: 5000, installDate: '2024-06-15', lastCheck: '2024-09-17', axleNumber: 2, isInnerTire: false },
    { pos: 'R2', status: 'good', serial: 'BR304', brand: 'Bridgestone', size: '11R', age: '3 เดือน', type: 'FRONT', condition: 'ใหม่', mileage: 5000, installDate: '2024-06-15', lastCheck: '2024-09-17', axleNumber: 2, isInnerTire: false },
    
    // Rear axles - dual tires
    { pos: 'L3', status: 'warning', serial: 'LL305', brand: 'LingLong', size: '11R', age: '12 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 30000, installDate: '2023-09-15', lastCheck: '2024-09-17', axleNumber: 3, isInnerTire: false },
    { pos: 'L4', status: 'good', serial: 'LL306', brand: 'LingLong', size: '11R', age: '8 เดือน', type: 'REAR', condition: 'ดี', mileage: 20000, installDate: '2024-01-15', lastCheck: '2024-09-17', axleNumber: 3, isInnerTire: true },
    { pos: 'R3', status: 'warning', serial: 'LL307', brand: 'LingLong', size: '11R', age: '12 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 30000, installDate: '2023-09-15', lastCheck: '2024-09-17', axleNumber: 3, isInnerTire: false },
    { pos: 'R4', status: 'critical', serial: 'LL308', brand: 'LingLong', size: '11R', age: '16 เดือน', type: 'REAR', condition: 'ต้องเปลี่ยน', mileage: 40000, installDate: '2023-05-15', lastCheck: '2024-09-17', axleNumber: 3, isInnerTire: true },
    
    { pos: 'L5', status: 'good', serial: 'LL309', brand: 'LingLong', size: '11R', age: '6 เดือน', type: 'REAR', condition: 'ดี', mileage: 15000, installDate: '2024-03-15', lastCheck: '2024-09-17', axleNumber: 4, isInnerTire: false },
    { pos: 'L6', status: 'good', serial: 'LL310', brand: 'LingLong', size: '11R', age: '6 เดือน', type: 'REAR', condition: 'ดี', mileage: 15000, installDate: '2024-03-15', lastCheck: '2024-09-17', axleNumber: 4, isInnerTire: true },
    { pos: 'R5', status: 'good', serial: 'LL311', brand: 'LingLong', size: '11R', age: '6 เดือน', type: 'REAR', condition: 'ดี', mileage: 15000, installDate: '2024-03-15', lastCheck: '2024-09-17', axleNumber: 4, isInnerTire: false },
    { pos: 'R6', status: 'warning', serial: 'LL312', brand: 'LingLong', size: '11R', age: '11 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 28000, installDate: '2023-10-15', lastCheck: '2024-09-17', axleNumber: 4, isInnerTire: true },
  ],
  'pickup-001': [
    { pos: 'FL', status: 'good', serial: 'TO001', brand: 'Toyo', size: '265/65R17', age: '4 เดือน', type: 'FRONT', condition: 'ดีเยี่ยม', mileage: 8000, installDate: '2024-05-15', lastCheck: '2024-09-22', axleNumber: 1, isInnerTire: false },
    { pos: 'FR', status: 'good', serial: 'TO002', brand: 'Toyo', size: '265/65R17', age: '4 เดือน', type: 'FRONT', condition: 'ดีเยี่ยม', mileage: 8000, installDate: '2024-05-15', lastCheck: '2024-09-22', axleNumber: 1, isInnerTire: false },
    { pos: 'RL', status: 'good', serial: 'TO003', brand: 'Toyo', size: '265/65R17', age: '4 เดือน', type: 'REAR', condition: 'ดีเยี่ยม', mileage: 8000, installDate: '2024-05-15', lastCheck: '2024-09-22', axleNumber: 2, isInnerTire: false },
    { pos: 'RR', status: 'good', serial: 'TO004', brand: 'Toyo', size: '265/65R17', age: '4 เดือน', type: 'REAR', condition: 'ดีเยี่ยม', mileage: 8000, installDate: '2024-05-15', lastCheck: '2024-09-22', axleNumber: 2, isInnerTire: false },
  ],
  'trailer-001': [
    // 12-wheel trailer - no front axles, all rear
    { pos: 'L1', status: 'good', serial: 'TR401', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 1, isInnerTire: false },
    { pos: 'L2', status: 'good', serial: 'TR402', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 1, isInnerTire: true },
    { pos: 'R1', status: 'good', serial: 'TR403', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 1, isInnerTire: false },
    { pos: 'R2', status: 'good', serial: 'TR404', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 1, isInnerTire: true },
    
    { pos: 'L3', status: 'good', serial: 'TR405', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 2, isInnerTire: false },
    { pos: 'L4', status: 'warning', serial: 'TR406', brand: 'LingLong', size: '295/80', age: '9 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 22000, installDate: '2023-12-21', lastCheck: '2024-09-21', axleNumber: 2, isInnerTire: true },
    { pos: 'R3', status: 'good', serial: 'TR407', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 2, isInnerTire: false },
    { pos: 'R4', status: 'good', serial: 'TR408', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 2, isInnerTire: true },
    
    { pos: 'L5', status: 'good', serial: 'TR409', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 3, isInnerTire: false },
    { pos: 'L6', status: 'good', serial: 'TR410', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 3, isInnerTire: true },
    { pos: 'R5', status: 'good', serial: 'TR411', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 3, isInnerTire: false },
    { pos: 'R6', status: 'good', serial: 'TR412', brand: 'LingLong', size: '295/80', age: '5 เดือน', type: 'REAR', condition: 'ดี', mileage: 12000, installDate: '2024-04-21', lastCheck: '2024-09-21', axleNumber: 3, isInnerTire: true },
  ],
  'trailer-002': [
    // 10-wheel trailer positions
    { pos: 'L1', status: 'good', serial: 'TR501', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 1, isInnerTire: false },
    { pos: 'L2', status: 'warning', serial: 'TR502', brand: 'LingLong', size: '295/80', age: '11 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 28000, installDate: '2023-10-16', lastCheck: '2024-09-16', axleNumber: 1, isInnerTire: true },
    { pos: 'R1', status: 'good', serial: 'TR503', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 1, isInnerTire: false },
    { pos: 'R2', status: 'warning', serial: 'TR504', brand: 'LingLong', size: '295/80', age: '11 เดือน', type: 'REAR', condition: 'ปานกลาง', mileage: 28000, installDate: '2023-10-16', lastCheck: '2024-09-16', axleNumber: 1, isInnerTire: true },
    
    { pos: 'L3', status: 'good', serial: 'TR505', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 2, isInnerTire: false },
    { pos: 'L4', status: 'good', serial: 'TR506', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 2, isInnerTire: true },
    { pos: 'R3', status: 'good', serial: 'TR507', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 2, isInnerTire: false },
    { pos: 'R4', status: 'good', serial: 'TR508', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 2, isInnerTire: true },
    
    { pos: 'L5', status: 'good', serial: 'TR509', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 3, isInnerTire: false },
    { pos: 'R5', status: 'good', serial: 'TR510', brand: 'LingLong', size: '295/80', age: '7 เดือน', type: 'REAR', condition: 'ดี', mileage: 18000, installDate: '2024-02-16', lastCheck: '2024-09-16', axleNumber: 3, isInnerTire: false },
  ]
};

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
  ],
  'trailer-001': [
    {
      id: '1',
      type: 'PRESSURE_CHECK',
      date: '2024-09-21',
      performedBy: 'ช่างสมชาย',
      notes: 'เช็คลมยางทุกตำแหน่ง - ปกติ'
    },
    {
      id: '2',
      type: 'INSPECTION',
      date: '2024-09-15',
      performedBy: 'ช่างสมพงษ์',
      notes: 'ตรวจสอบสภาพยางรายเดือน'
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
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowMaintenanceDialog(true)}
                  >
                    <Wrench className="h-4 w-4 mr-2" />
                    บำรุงรักษา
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
                <TireDetailsPanel 
                  tire={selectedTireData}
                  onReplace={() => setShowTireReplaceDialog(true)}
                  onMaintenance={() => setShowMaintenanceDialog(true)}
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Dialogs */}
        <MaintenanceDialog 
          open={showMaintenanceDialog}
          onOpenChange={setShowMaintenanceDialog}
          vehicle={selectedVehicle}
          tirePosition={selectedTirePosition}
        />

        <TireReplaceDialog 
          open={showTireReplaceDialog}
          onOpenChange={setShowTireReplaceDialog}
          vehicle={selectedVehicle}
          tirePosition={selectedTirePosition}
          currentTire={selectedTireData}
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

  // Mobile Layout with Stepper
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
                onReplace={() => setShowTireReplaceDialog(true)}
                onMaintenance={() => setShowMaintenanceDialog(true)}
              />
            </CardContent>
          </>
        )}
      </Card>

      {/* Mobile Dialogs */}
      <MaintenanceDialog 
        open={showMaintenanceDialog}
        onOpenChange={setShowMaintenanceDialog}
        vehicle={selectedVehicle}
        tirePosition={selectedTirePosition}
      />

      <TireReplaceDialog 
        open={showTireReplaceDialog}
        onOpenChange={setShowTireReplaceDialog}
        vehicle={selectedVehicle}
        tirePosition={selectedTirePosition}
        currentTire={selectedTireData}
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

// Mobile Tire Details Component
function MobileTireDetails({ 
  tire, 
  onReplace, 
  onMaintenance 
}: { 
  tire: TirePosition; 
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

      {/* Tire Information Grid */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="space-y-3">
          <div>
            <span className="text-muted-foreground text-xs">Serial Number</span>
            <div className="font-medium">{tire.serial}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ยี่ห้อ</span>
            <div className="font-medium">{tire.brand}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ขนาด</span>
            <div className="font-medium">{tire.size}</div>
          </div>
          <div>
            <span className="text-muted-foreground text-xs">ประเภท</span>
            <div className="font-medium">{tire.type === 'FRONT' ? 'ยางหน้า' : 'ยางหลัง'}</div>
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

      {/* Additional Info */}
      <div className="p-3 bg-muted/30 rounded-lg text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">เพลาที่:</span>
          <span className="font-medium">{tire.axleNumber} {tire.isInnerTire ? '(ใน)' : '(นอก)'}</span>
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-muted-foreground">สภาพ:</span>
          <span className="font-medium">{tire.condition}</span>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button 
          variant="outline" 
          onClick={onMaintenance}
          className="flex flex-col gap-1 h-auto py-3"
        >
          <Wrench className="w-5 h-5" />
          <span className="text-xs">บันทึกการซ่อม</span>
        </Button>
        <Button 
          variant="outline" 
          onClick={onReplace}
          className="flex flex-col gap-1 h-auto py-3"
        >
          <RotateCcw className="w-5 h-5" />
          <span className="text-xs">เปลี่ยนยาง</span>
        </Button>
      </div>
    </div>
  );
}

// Tire Details Panel (Desktop)
function TireDetailsPanel({ 
  tire, 
  onReplace, 
  onMaintenance 
}: { 
  tire: TirePosition; 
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
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
          <div className="space-y-2">
            <div><strong>Serial Number:</strong> {tire.serial}</div>
            <div><strong>ยี่ห้อ:</strong> {tire.brand}</div>
            <div><strong>ขนาด:</strong> {tire.size}</div>
            <div><strong>ประเภท:</strong> {tire.type === 'FRONT' ? 'ยางหน้า' : 'ยางหลัง'}</div>
            <div><strong>อายุการใช้งาน:</strong> {tire.age}</div>
            <div><strong>เพลาที่:</strong> {tire.axleNumber} {tire.isInnerTire ? '(ใน)' : '(นอก)'}</div>
          </div>
          <div className="space-y-2">
            <div><strong>สภาพ:</strong> 
              <Badge className={cn("ml-2", getStatusClasses(tire.status))}>
                {getStatusText(tire.status)}
              </Badge>
            </div>
            <div><strong>ระยะทาง:</strong> {tire.mileage?.toLocaleString()} km</div>
            <div><strong>วันที่ติดตั้ง:</strong> {tire.installDate ? new Date(tire.installDate).toLocaleDateString('th-TH') : 'N/A'}</div>
            <div><strong>ตรวจล่าสุด:</strong> {tire.lastCheck ? new Date(tire.lastCheck).toLocaleDateString('th-TH') : 'N/A'}</div>
            <div><strong>สภาพ:</strong> {tire.condition}</div>
          </div>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Button size="sm" variant="outline" onClick={onMaintenance} className="text-primary border-primary/30 hover:bg-primary/10">
            <Wrench className="w-4 h-4 mr-1" />
            บันทึกการซ่อม
          </Button>
          <Button size="sm" variant="outline" onClick={onReplace} className="text-success border-success/30 hover:bg-success/10">
            <RotateCcw className="w-4 h-4 mr-1" />
            เปลี่ยนยาง
          </Button>
          <Button size="sm" variant="outline" className="text-info border-info/30 hover:bg-info/10">
            <Clock className="w-4 h-4 mr-1" />
            ประวัติ
          </Button>
          <Button size="sm" variant="outline" className="text-warning border-warning/30 hover:bg-warning/10">
            <Edit className="w-4 h-4 mr-1" />
            แก้ไข
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Maintenance Dialog
function MaintenanceDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  tirePosition 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  tirePosition: string | null;
}) {
  const [maintenanceType, setMaintenanceType] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [cost, setCost] = useState("");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>บันทึกการบำรุงรักษา</DialogTitle>
          <DialogDescription>
            {vehicle.name} {tirePosition ? `- ตำแหน่ง ${tirePosition}` : ''}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="maintenance-type">ประเภทการบำรุงรักษา</Label>
            <Select value={maintenanceType} onValueChange={setMaintenanceType}>
              <SelectTrigger>
                <SelectValue placeholder="เลือกประเภท" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PRESSURE_CHECK">เช็คลมยาง</SelectItem>
                <SelectItem value="ROTATION">สลับยาง</SelectItem>
                <SelectItem value="PATCH">ปะยาง</SelectItem>
                <SelectItem value="REPLACEMENT">เปลี่ยนยาง</SelectItem>
                <SelectItem value="INSPECTION">ตรวจสอบทั่วไป</SelectItem>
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
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="notes">หมายเหตุ</Label>
            <Textarea
              id="notes"
              placeholder="รายละเอียดการทำงาน..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={() => onOpenChange(false)}>
            บันทึก
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Tire Replace Dialog
function TireReplaceDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  tirePosition,
  currentTire 
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  tirePosition: string | null;
  currentTire: TirePosition | null;
}) {
  const [newTireSerial, setNewTireSerial] = useState("");
  const [reason, setReason] = useState("");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>เปลี่ยนยาง</DialogTitle>
          <DialogDescription>
            {vehicle.name} - ตำแหน่ง {tirePosition}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {currentTire && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium">ยางเดิม</p>
              <p className="text-xs text-muted-foreground">
                {currentTire.serial} - {currentTire.brand} {currentTire.size}
              </p>
              <p className="text-xs text-muted-foreground">
                เพลาที่ {currentTire.axleNumber} {currentTire.isInnerTire ? '(ใน)' : '(นอก)'}
              </p>
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="new-tire">Serial Number ยางใหม่</Label>
            <Input
              id="new-tire"
              placeholder="เช่น BR011"
              value={newTireSerial}
              onChange={(e) => setNewTireSerial(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="reason">เหตุผลในการเปลี่ยน</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="เลือกเหตุผล" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="worn">ยางสึกหรอ</SelectItem>
                <SelectItem value="damaged">ยางชำรุด</SelectItem>
                <SelectItem value="puncture">ยางแตก</SelectItem>
                <SelectItem value="rotation">การสลับยาง</SelectItem>
                <SelectItem value="preventive">การบำรุงรักษาเชิงป้องกัน</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button type="submit" onClick={() => onOpenChange(false)}>
            เปลี่ยนยาง
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
          <DialogTitle>ประวัติการบำรุงรักษา</DialogTitle>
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
                    <strong>ค่าใช้จ่าย:</strong> {record.cost.toLocaleString()} บาท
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
    warning: 'ควรเปลี่ยน',
    critical: 'เปลี่ยนด่วน',
    empty: 'ว่าง',
  };
  return texts[status as keyof typeof texts] || status;
}

function getMaintenanceTypeLabel(type: string): string {
  const labels = {
    PRESSURE_CHECK: 'เช็คลมยาง',
    ROTATION: 'สลับยาง',
    PATCH: 'ปะยาง',
    REPLACEMENT: 'เปลี่ยนยาง',
    INSPECTION: 'ตรวจสอบ',
  };
  return labels[type as keyof typeof labels] || type;
}