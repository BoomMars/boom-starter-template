// components/vehicles/VehicleCard.tsx

"use client";

import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";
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

interface VehicleCardProps {
  vehicle: Vehicle;
  isSelected: boolean;
  onClick: () => void;
  mobile?: boolean;
}

export function VehicleCard({ 
  vehicle, 
  isSelected, 
  onClick,
  mobile = false 
}: VehicleCardProps) {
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

// Helper function
function getVehicleTypeLabel(type: 'TRUCK' | 'TRAILER' | 'PICKUP'): string {
  const labels = {
    TRUCK: 'รถบรรทุก',
    TRAILER: 'รถพ่วง',
    PICKUP: 'รถกระบะ',
  };
  return labels[type];
}