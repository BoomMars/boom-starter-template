// components/vehicles/MobileBreadcrumb.tsx

"use client";

import { Home, ChevronRight, Eye } from "lucide-react";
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

type MobileStep = 'vehicles' | 'visualization' | 'tire-detail';

interface MobileBreadcrumbProps {
  mobileStep: MobileStep;
  selectedVehicle: Vehicle;
  selectedTirePosition: string | null;
  onBackToVehicles: () => void;
  onBackToVisualization: () => void;
  isMobile: boolean;
}

export function MobileBreadcrumb({
  mobileStep,
  selectedVehicle,
  selectedTirePosition,
  onBackToVehicles,
  onBackToVisualization,
  isMobile
}: MobileBreadcrumbProps) {
  if (!isMobile) return null;

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 overflow-x-auto">
      <button 
        onClick={onBackToVehicles}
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
            onClick={onBackToVisualization}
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
}