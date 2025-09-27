// components/vehicles/TireDetailsPanel.tsx

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { 
  Eye,
  Wrench,
  RotateCcw,
  Clock,
  DollarSign,
  ArrowRightLeft,
  AlertCircle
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

interface TireDetailsPanelProps {
  tire: TirePosition;
  vehicle: Vehicle;
  onReplace: () => void;
  onMaintenance: () => void;
  onRotation?: () => void;
  mobile?: boolean;
}

export function TireDetailsPanel({ 
  tire, 
  vehicle,
  onReplace, 
  onMaintenance,
  onRotation,
  mobile = false
}: TireDetailsPanelProps) {
  if (mobile) {
    return <MobileTireDetails 
      tire={tire} 
      vehicle={vehicle} 
      onReplace={onReplace} 
      onMaintenance={onMaintenance}
      onRotation={onRotation}
    />;
  }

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
              <span className="text-muted-foreground">ทะเบียนรถ:</span>
              <div className="font-semibold">{vehicle.licensePlate}</div>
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

          {onRotation && (
            <Button 
              size="sm" 
              variant="outline" 
              onClick={onRotation}
              className="text-info border-info/30 hover:bg-info/10"
            >
              <ArrowRightLeft className="w-4 h-4 mr-2" />
              สลับยาง
            </Button>
          )}

          <Button
            size="sm"
            variant="outline"
            className="text-muted-foreground border-muted-foreground/30 hover:bg-muted/10"
            asChild
          >
            <a href="/dashboard/inventory/BR001">
              <AlertCircle className="w-4 h-4 mr-2" />
              ข้อมูลยาง
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Mobile Tire Details Component
function MobileTireDetails({ 
  tire, 
  vehicle,
  onReplace, 
  onMaintenance,
  onRotation
}: { 
  tire: TirePosition; 
  vehicle: Vehicle;
  onReplace: () => void; 
  onMaintenance: () => void; 
  onRotation?: () => void;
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
            <span className="text-muted-foreground text-xs">ทะเบียนรถ</span>
            <div className="font-medium">{vehicle.licensePlate}</div>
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
      
      {/* Rotation Button - Full width on mobile */}
      {onRotation && (
        <Button 
          variant="outline" 
          onClick={onRotation}
          className="w-full flex items-center gap-2 text-info border-info/30 hover:bg-info/10"
        >
          <ArrowRightLeft className="w-4 h-4" />
          สลับยางทั้งรถ
        </Button>
      )}
    </div>
  );
}

// Helper Functions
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