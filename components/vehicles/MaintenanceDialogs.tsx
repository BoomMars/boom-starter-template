// components/vehicles/MaintenanceDialogs.tsx

"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { 
  Wrench,
  RotateCcw,
  CheckCircle2,
  Package,
  History
} from "lucide-react";

// Types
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

interface MaintenanceRecord {
  id: string;
  type: 'PRESSURE_CHECK' | 'ROTATION' | 'PATCH' | 'REPLACEMENT' | 'INSPECTION' | 'FLIP';
  date: string;
  performedBy: string;
  cost?: number;
  notes?: string;
  tirePosition?: string;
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
  maintenanceHistory?: {
    PRESSURE_CHECK?: MaintenanceRecord;
    ROTATION?: MaintenanceRecord;
    PATCH?: MaintenanceRecord;
    REPLACEMENT?: MaintenanceRecord;
    INSPECTION?: MaintenanceRecord;
    FLIP?: MaintenanceRecord;
  };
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

// Enhanced Maintenance Dialog
interface MaintenanceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  tire: TirePosition | null;
}

export function MaintenanceDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  tire
}: MaintenanceDialogProps) {
  const [maintenanceType, setMaintenanceType] = useState<string>("");
  const [cost, setCost] = useState("");
  const [notes, setNotes] = useState("");
  const [performedBy, setPerformedBy] = useState("ช่างสมชาย");

  const maintenanceTypes = [
    { value: 'PRESSURE_CHECK', label: 'เช็คลมยาง' },
    { value: 'PATCH', label: 'ปะยาง' },
    { value: 'FLIP', label: 'กลับหน้ายาง' },
    { value: 'INSPECTION', label: 'ตรวจสอบทั่วไป' },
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
interface TireReplaceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  currentTire: TirePosition | null;
  warehouseTires: WarehouseTire[];
}

export function TireReplaceDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  currentTire,
  warehouseTires
}: TireReplaceDialogProps) {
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

// History Dialog
interface HistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  history: MaintenanceRecord[];
}

export function HistoryDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  history 
}: HistoryDialogProps) {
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
    PATCH: 'ปะยาง',
    REPLACEMENT: 'เปลี่ยนยาง',
    INSPECTION: 'ตรวจสอบ',
    FLIP: 'กลับหน้ายาง',
    ROTATION: 'สลับยาง'
  };
  return labels[type as keyof typeof labels] || type;
}