// components/vehicles/TireRotationDialog.tsx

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  RotateCcw,
  CheckCircle2,
  ArrowLeftRight,
  AlertTriangle,
  Info,
  Truck
} from "lucide-react";
import { cn } from "@/lib/utils";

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
}

interface TireRotationPair {
  fromPosition: string;
  toPosition: string;
  fromTire: TirePosition;
  toTire: TirePosition;
}

interface TireRotationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle;
  tirePositions: TirePosition[];
}

export function TireRotationDialog({ 
  open, 
  onOpenChange, 
  vehicle, 
  tirePositions
}: TireRotationDialogProps) {
  const [selectedFromPosition, setSelectedFromPosition] = useState<string>("");
  const [selectedToPosition, setSelectedToPosition] = useState<string>("");
  const [rotationPairs, setRotationPairs] = useState<TireRotationPair[]>([]);
  const [cost, setCost] = useState("");
  const [notes, setNotes] = useState("");
  const [performedBy, setPerformedBy] = useState("ช่างสมชาย");
  const [rotationReason, setRotationReason] = useState("");

  const mechanics = [
    'ช่างสมชาย',
    'ช่างสมพงษ์',
    'ช่างมานะ',
    'ช่างประยุทธ'
  ];

  const rotationReasons = [
    { value: 'even_wear', label: 'การสึกหรอที่เท่ากัน' },
    { value: 'preventive', label: 'การบำรุงรักษาเชิงป้องกัน' },
    { value: 'tire_balance', label: 'ปรับสมดุลยาง' },
    { value: 'performance', label: 'เพิ่มประสิทธิภาพ' },
    { value: 'scheduled', label: 'ตามกำหนดการ' }
  ];

  // Filter available tires (exclude empty positions)
  const availableTires = tirePositions.filter(tire => 
    tire.status !== 'empty' && tire.serial
  );

  // Filter positions that are already in rotation pairs
  const usedPositions = new Set([
    ...rotationPairs.map(pair => pair.fromPosition),
    ...rotationPairs.map(pair => pair.toPosition)
  ]);

  const availableFromPositions = availableTires.filter(tire => 
    !usedPositions.has(tire.pos)
  );

  const availableToPositions = availableTires.filter(tire => 
    !usedPositions.has(tire.pos) && tire.pos !== selectedFromPosition
  );

  const selectedFromTire = availableTires.find(tire => tire.pos === selectedFromPosition);
  const selectedToTire = availableTires.find(tire => tire.pos === selectedToPosition);

  // Validation for tire compatibility
  const isCompatibleRotation = (fromTire: TirePosition, toTire: TirePosition) => {
    // Check if sizes match
    if (fromTire.size !== toTire.size) return false;
    
    // For trucks, consider axle compatibility
    if (vehicle.type === 'TRUCK') {
      // Front tires should only rotate with other front tires in most cases
      if (fromTire.type !== toTire.type && 
          (fromTire.type === 'FRONT' || toTire.type === 'FRONT')) {
        return 'warning'; // Allow but warn
      }
    }
    
    return true;
  };

  const addRotationPair = () => {
    if (!selectedFromTire || !selectedToTire) return;

    const compatibility = isCompatibleRotation(selectedFromTire, selectedToTire);
    
    const newPair: TireRotationPair = {
      fromPosition: selectedFromPosition,
      toPosition: selectedToPosition,
      fromTire: selectedFromTire,
      toTire: selectedToTire,
    };

    setRotationPairs([...rotationPairs, newPair]);
    setSelectedFromPosition("");
    setSelectedToPosition("");
  };

  const removeRotationPair = (index: number) => {
    const newPairs = rotationPairs.filter((_, i) => i !== index);
    setRotationPairs(newPairs);
  };

  const handleSubmit = () => {
    if (rotationPairs.length === 0 || !rotationReason) return;

    // Here you would typically save to your backend
    const rotationRecord = {
      vehicleId: vehicle.id,
      type: 'ROTATION' as const,
      rotationPairs: rotationPairs,
      reason: rotationReason,
      cost: parseFloat(cost) || 0,
      notes,
      performedBy,
      date: new Date().toISOString()
    };

    console.log('Tire rotation record:', rotationRecord);
    
    // Reset form
    setRotationPairs([]);
    setSelectedFromPosition("");
    setSelectedToPosition("");
    setCost("");
    setNotes("");
    setRotationReason("");
    onOpenChange(false);
  };

  const resetForm = () => {
    setRotationPairs([]);
    setSelectedFromPosition("");
    setSelectedToPosition("");
    setCost("");
    setNotes("");
    setRotationReason("");
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      if (!open) resetForm();
      onOpenChange(open);
    }}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5" />
            สลับยาง
          </DialogTitle>
          <DialogDescription>
            {vehicle.name} - {vehicle.licensePlate} ({getVehicleTypeLabel(vehicle.type)} {vehicle.wheelCount} ล้อ)
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Vehicle Info */}
          <Card className="bg-muted/30">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Truck className="w-4 h-4" />
                ข้อมูลรถ
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">ยางทั้งหมด:</span>
                  <div className="font-medium">{availableTires.length} เส้น</div>
                </div>
                <div>
                  <span className="text-muted-foreground">ระยะทาง:</span>
                  <div className="font-medium">{vehicle.mileage.toLocaleString()} km</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Add Rotation Pair Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">เพิ่มคู่ยางที่ต้องการสลับ</CardTitle>
              <CardDescription>
                เลือกตำแหน่งยางที่ต้องการสลับกัน
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* From Position */}
                <div className="space-y-2">
                  <Label htmlFor="from-position">จากตำแหน่ง</Label>
                  <Select value={selectedFromPosition} onValueChange={setSelectedFromPosition}>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกตำแหน่งต้นทาง" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableFromPositions.map((tire) => (
                        <SelectItem key={tire.pos} value={tire.pos}>
                          <div className="flex items-center justify-between w-full">
                            <span className="font-medium">{tire.pos}</span>
                            <span className="text-muted-foreground ml-2">
                              {tire.brand} {tire.size} ({tire.serial})
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {selectedFromTire && (
                    <TireInfoCard tire={selectedFromTire} />
                  )}
                </div>

                {/* To Position */}
                <div className="space-y-2">
                  <Label htmlFor="to-position">ไปยังตำแหน่ง</Label>
                  <Select 
                    value={selectedToPosition} 
                    onValueChange={setSelectedToPosition}
                    disabled={!selectedFromPosition}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกตำแหน่งปลายทาง" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableToPositions.map((tire) => (
                        <SelectItem key={tire.pos} value={tire.pos}>
                          <div className="flex items-center justify-between w-full">
                            <span className="font-medium">{tire.pos}</span>
                            <span className="text-muted-foreground ml-2">
                              {tire.brand} {tire.size} ({tire.serial})
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {selectedToTire && (
                    <TireInfoCard tire={selectedToTire} />
                  )}
                </div>
              </div>

              {/* Compatibility Warning */}
              {selectedFromTire && selectedToTire && (
                <CompatibilityCheck 
                  fromTire={selectedFromTire} 
                  toTire={selectedToTire}
                  vehicleType={vehicle.type}
                />
              )}

              {/* Add Pair Button */}
              <div className="flex justify-center">
                <Button 
                  onClick={addRotationPair}
                  disabled={!selectedFromPosition || !selectedToPosition}
                  className="flex items-center gap-2"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  เพิ่มคู่การสลับ
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Rotation Pairs List */}
          {rotationPairs.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">รายการคู่ยางที่จะสลับ</CardTitle>
                <CardDescription>
                  รายการยางที่จะทำการสลับตำแหน่ง ({rotationPairs.length} คู่)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {rotationPairs.map((pair, index) => (
                    <RotationPairCard 
                      key={index}
                      pair={pair}
                      onRemove={() => removeRotationPair(index)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Separator />

          {/* Rotation Details */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="rotation-reason">เหตุผลในการสลับยาง</Label>
              <Select value={rotationReason} onValueChange={setRotationReason}>
                <SelectTrigger>
                  <SelectValue placeholder="เลือกเหตุผลในการสลับยาง" />
                </SelectTrigger>
                <SelectContent>
                  {rotationReasons.map((reason) => (
                    <SelectItem key={reason.value} value={reason.value}>
                      {reason.label}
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
                ค่าแรงในการสลับยาง (ใส่ 0 หากไม่มีค่าใช้จ่าย)
              </p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">หมายเหตุ</Label>
              <Textarea
                id="notes"
                placeholder="รายละเอียดการสลับยาง, สภาพยางก่อนสลับ, หรือข้อสังเกตอื่นๆ..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            ยกเลิก
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={rotationPairs.length === 0 || !rotationReason}
            className="bg-primary hover:bg-primary/90"
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            บันทึกการสลับยาง
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Helper Components
function TireInfoCard({ tire }: { tire: TirePosition }) {
  return (
    <div className="p-3 bg-muted/50 rounded-lg border">
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium text-sm">{tire.serial}</span>
        <Badge className={cn(getStatusClasses(tire.status))}>
          {getStatusText(tire.status)}
        </Badge>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
        <div>ยี่ห้อ: {tire.brand}</div>
        <div>ขนาด: {tire.size}</div>
        <div>อายุ: {tire.age}</div>
        <div>ระยะทาง: {tire.mileage?.toLocaleString()} km</div>
      </div>
    </div>
  );
}

function CompatibilityCheck({ 
  fromTire, 
  toTire, 
  vehicleType 
}: { 
  fromTire: TirePosition; 
  toTire: TirePosition;
  vehicleType: Vehicle['type'];
}) {
  const issues = [];
  
  // Size compatibility
  if (fromTire.size !== toTire.size) {
    issues.push({
      type: 'error' as const,
      message: `ขนาดยางไม่ตรงกัน: ${fromTire.size} ≠ ${toTire.size}`
    });
  }

  // Brand compatibility (warning only)
  if (fromTire.brand !== toTire.brand) {
    issues.push({
      type: 'warning' as const,
      message: `ยี่ห้อยางต่างกัน: ${fromTire.brand} ↔ ${toTire.brand}`
    });
  }

  // Type compatibility for trucks
  if (vehicleType === 'TRUCK' && fromTire.type !== toTire.type) {
    issues.push({
      type: 'warning' as const,
      message: `ประเภทยางต่างกัน: ${fromTire.type === 'FRONT' ? 'ยางหน้า' : 'ยางหลัง'} ↔ ${toTire.type === 'FRONT' ? 'ยางหน้า' : 'ยางหลัง'}`
    });
  }

  // Age difference warning
  if (fromTire.age && toTire.age) {
    const fromAge = parseInt(fromTire.age);
    const toAge = parseInt(toTire.age);
    if (Math.abs(fromAge - toAge) > 6) {
      issues.push({
        type: 'warning' as const,
        message: `อายุยางต่างกันมาก: ${fromTire.age} ↔ ${toTire.age}`
      });
    }
  }

  if (issues.length === 0) {
    return (
      <Alert className="border-success/30 bg-success/5">
        <CheckCircle2 className="h-4 w-4 text-success" />
        <AlertDescription className="text-success">
          ยางทั้งสองตำแหน่งเข้ากันได้ดี สามารถสลับได้
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-2">
      {issues.map((issue, index) => (
        <Alert 
          key={index}
          variant={issue.type === 'error' ? 'destructive' : 'default'}
          className={issue.type === 'warning' ? 'border-warning/30 bg-warning/5' : ''}
        >
          {issue.type === 'error' ? (
            <AlertTriangle className="h-4 w-4" />
          ) : (
            <Info className="h-4 w-4 text-warning" />
          )}
          <AlertDescription className={issue.type === 'warning' ? 'text-warning' : ''}>
            {issue.message}
          </AlertDescription>
        </Alert>
      ))}
    </div>
  );
}

function RotationPairCard({ 
  pair, 
  onRemove 
}: { 
  pair: TireRotationPair; 
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg bg-primary/5">
      <div className="flex-1">
        <div className="flex items-center gap-4">
          {/* From Tire */}
          <div className="text-center">
            <div className="font-medium text-sm">{pair.fromPosition}</div>
            <div className="text-xs text-muted-foreground">{pair.fromTire.serial}</div>
            <div className="text-xs text-muted-foreground">
              {pair.fromTire.brand} {pair.fromTire.size}
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center">
            <ArrowLeftRight className="w-5 h-5 text-primary" />
          </div>

          {/* To Tire */}
          <div className="text-center">
            <div className="font-medium text-sm">{pair.toPosition}</div>
            <div className="text-xs text-muted-foreground">{pair.toTire.serial}</div>
            <div className="text-xs text-muted-foreground">
              {pair.toTire.brand} {pair.toTire.size}
            </div>
          </div>
        </div>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onRemove}
        className="text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        ลบ
      </Button>
    </div>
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