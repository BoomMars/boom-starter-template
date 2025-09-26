// components/vehicles/TruckVisualization.tsx

"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Truck } from "lucide-react";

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

interface TruckVisualizationProps {
  vehicle: Vehicle;
  tirePositions: TirePosition[];
  selectedPosition: string | null;
  onPositionSelect: (position: string) => void;
}

export function TruckVisualization({ 
  vehicle, 
  tirePositions, 
  selectedPosition, 
  onPositionSelect 
}: TruckVisualizationProps) {
  // Route to appropriate visualization based on wheel count
  switch (vehicle.wheelCount) {
    case 4:
      return <Truck4WheelVisualization 
        vehicle={vehicle}
        tirePositions={tirePositions}
        selectedPosition={selectedPosition}
        onPositionSelect={onPositionSelect}
      />;
    case 6:
      return <Truck6WheelVisualization 
        vehicle={vehicle}
        tirePositions={tirePositions}
        selectedPosition={selectedPosition}
        onPositionSelect={onPositionSelect}
      />;
    case 10:
      return <Truck10WheelVisualization 
        vehicle={vehicle}
        tirePositions={tirePositions}
        selectedPosition={selectedPosition}
        onPositionSelect={onPositionSelect}
      />;
    case 12:
      return <Truck12WheelVisualization 
        vehicle={vehicle}
        tirePositions={tirePositions}
        selectedPosition={selectedPosition}
        onPositionSelect={onPositionSelect}
      />;
    default:
      return <div className="text-center text-muted-foreground">
        ไม่รองรับประเภทรถนี้ ({vehicle.wheelCount} ล้อ)
      </div>;
  }
}

// 4-Wheel Truck (รถบรรทุก 4 ล้อ)
function Truck4WheelVisualization({ 
  vehicle, 
  tirePositions, 
  selectedPosition, 
  onPositionSelect 
}: TruckVisualizationProps) {
  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800">{vehicle.name}</h3>
        <p className="text-sm text-gray-600">
          {vehicle.brand} | {vehicle.licensePlate} | รถบรรทุก 4 ล้อ
        </p>
      </div>

      <div className="relative p-8">
        {/* Truck Body - Smaller for 4-wheel */}
        <div className="w-48 h-64 border-2 border-foreground/20 rounded-lg bg-gradient-to-b from-primary/5 to-primary/10 relative shadow-soft">
          
          {/* Cab */}
          <TruckCab />
          
          {/* Front Axle - L1, R1 */}
          <div className="absolute top-12 left-0 right-0 flex justify-between">
            <div className="-ml-6">
              {getTiresByPosition(tirePositions, 'L1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
            <div className="-mr-6">
              {getTiresByPosition(tirePositions, 'R1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
          </div>

          {/* Rear Axle - L2, R2 */}
          <div className="absolute bottom-12 left-0 right-0 flex justify-between">
            <div className="-ml-6">
              {getTiresByPosition(tirePositions, 'L2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
            <div className="-mr-6">
              {getTiresByPosition(tirePositions, 'R2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 6-Wheel Truck (รถบรรทุก 6 ล้อ)
function Truck6WheelVisualization({ 
  vehicle, 
  tirePositions, 
  selectedPosition, 
  onPositionSelect 
}: TruckVisualizationProps) {
  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800">{vehicle.name}</h3>
        <p className="text-sm text-gray-600">
          {vehicle.brand} | {vehicle.licensePlate} | รถบรรทุก 6 ล้อ
        </p>
      </div>

      <div className="relative p-8">
        {/* Truck Body - Medium for 6-wheel */}
        <div className="w-56 h-80 border-2 border-foreground/20 rounded-lg bg-gradient-to-b from-primary/5 to-primary/10 relative shadow-soft">
          
          {/* Cab */}
          <TruckCab />
          
          {/* Front Axle - L1, R1 */}
          <div className="absolute top-12 left-0 right-0 flex justify-between">
            <div className="-ml-6">
              {getTiresByPosition(tirePositions, 'L1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
            <div className="-mr-6">
              {getTiresByPosition(tirePositions, 'R1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
          </div>

          {/* Rear Axle - Dual tires L2+L3, R2+R3 */}
          <div className="absolute bottom-12 left-0 right-0 flex justify-between">
            <div className="flex flex-col-2 gap-1 -ml-14">
              {getTiresByPosition(tirePositions, 'L2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'L3').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
            <div className="flex flex-col-2 gap-1 -mr-14">
              {getTiresByPosition(tirePositions, 'R2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'R3').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 10-Wheel Truck (รถบรรทุก 10 ล้อ)
function Truck10WheelVisualization({ 
  vehicle, 
  tirePositions, 
  selectedPosition, 
  onPositionSelect 
}: TruckVisualizationProps) {
  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800">{vehicle.name}</h3>
        <p className="text-sm text-gray-600">
          {vehicle.brand} | {vehicle.licensePlate} | รถบรรทุก 10 ล้อ
        </p>
      </div>

      <div className="relative p-8">
        {/* Truck Body - Large for 10-wheel */}
        <div className="w-64 h-96 border-2 border-foreground/20 rounded-lg bg-gradient-to-b from-primary/5 to-primary/10 relative shadow-soft">
          
          {/* Cab */}
          <TruckCab />
          
          {/* Front Axle - L1, R1 */}
          <div className="absolute top-12 left-0 right-0 flex justify-between">
            <div className="-ml-6">
              {getTiresByPosition(tirePositions, 'L1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
            <div className="-mr-6">
              {getTiresByPosition(tirePositions, 'R1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
          </div>

          {/* Rear Axle 1 - Dual tires L2+L3, R2+R3 */}
          <div className="absolute top-32 left-0 right-0 flex justify-between">
            <div className="flex flex-col-2 gap-1 -ml-14">
              {getTiresByPosition(tirePositions, 'L2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'L3').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
            <div className="flex flex-col-2 gap-1 -mr-14">
              {getTiresByPosition(tirePositions, 'R2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'R3').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
          </div>

          {/* Rear Axle 2 - Dual tires L4+L5, R4+R5 */}
          <div className="absolute bottom-12 left-0 right-0 flex justify-between">
            <div className="flex flex-col-2 gap-1 -ml-14">
              {getTiresByPosition(tirePositions, 'L4').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'L5').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
            <div className="flex flex-col-2 gap-1 -mr-14">
              {getTiresByPosition(tirePositions, 'R4').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'R5').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 12-Wheel Truck (รถบรรทุก 12 ล้อ)
function Truck12WheelVisualization({ 
  vehicle, 
  tirePositions, 
  selectedPosition, 
  onPositionSelect 
}: TruckVisualizationProps) {
  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800">{vehicle.name}</h3>
        <p className="text-sm text-gray-600">
          {vehicle.brand} | {vehicle.licensePlate} | รถบรรทุก 12 ล้อ
        </p>
      </div>

      <div className="relative p-8">
        {/* Truck Body - Extra large for 12-wheel */}
        <div className="w-72 h-[420px] border-2 border-foreground/20 rounded-lg bg-gradient-to-b from-primary/5 to-primary/10 relative shadow-soft">
          
          {/* Cab */}
          <TruckCab />
          
          {/* Front Axle 1 - L1, R1 */}
          <div className="absolute top-12 left-0 right-0 flex justify-between">
            <div className="-ml-6">
              {getTiresByPosition(tirePositions, 'L1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
            <div className="-mr-6">
              {getTiresByPosition(tirePositions, 'R1').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
          </div>

          {/* Front Axle 2 - L2, R2 */}
          <div className="absolute top-28 left-0 right-0 flex justify-between">
            <div className="-ml-6">
              {getTiresByPosition(tirePositions, 'L2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
            <div className="-mr-6">
              {getTiresByPosition(tirePositions, 'R2').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos} 
                />
              ))}
            </div>
          </div>

          {/* Rear Axle 1 - Dual tires L3+L4, R3+R4 */}
          <div className="absolute top-48 left-0 right-0 flex justify-between">
            <div className="flex flex-col-2 gap-1 -ml-14">
              {getTiresByPosition(tirePositions, 'L3').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'L4').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
            <div className="flex flex-col-2 gap-1 -mr-14">
              {getTiresByPosition(tirePositions, 'R3').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'R4').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
          </div>

          {/* Rear Axle 2 - Dual tires L5+L6, R5+R6 */}
          <div className="absolute bottom-12 left-0 right-0 flex justify-between">
            <div className="flex flex-col-2 gap-1 -ml-14">
              {getTiresByPosition(tirePositions, 'L5').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'L6').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
            <div className="flex flex-col-2 gap-1 -mr-14">
              {getTiresByPosition(tirePositions, 'R5').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
              {getTiresByPosition(tirePositions, 'R6').map(tire => (
                <TireComponent 
                  key={tire.pos} 
                  tire={tire} 
                  onClick={() => onPositionSelect(tire.pos)} 
                  selected={selectedPosition === tire.pos}
                  size="dual"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Truck Cab Component
function TruckCab() {
  return (
    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-20 h-12 bg-primary/20 rounded-t-lg border-2 border-foreground/20">
      <div className="text-xs text-center pt-2 font-semibold text-muted-foreground">
        <Truck className="w-4 h-4 mx-auto" />
      </div>
    </div>
  );
}

// Enhanced Tire Component with different sizes
function TireComponent({ 
  tire, 
  onClick, 
  selected,
  size = "single"
}: { 
  tire: TirePosition; 
  onClick: () => void; 
  selected: boolean;
  size?: "single" | "dual";
}) {
  const statusColors = {
    good: 'bg-success/20 border-success hover:bg-success/30',
    warning: 'bg-warning/20 border-warning hover:bg-warning/30',
    critical: 'bg-destructive/20 border-destructive hover:bg-destructive/30',
    empty: 'bg-muted border-muted-foreground hover:bg-muted/80',
  };

  const sizeClasses = {
    single: "w-16 h-12",
    dual: "w-14 h-10"
  };

  return (
    <div 
      className={cn(
        "rounded-lg border-2 cursor-pointer transition-all hover:scale-105 relative",
        sizeClasses[size],
        statusColors[tire.status],
        selected ? "ring-2 ring-primary shadow-soft-lg transform scale-110 z-10" : ""
      )}
      onClick={onClick}
      title={`${tire.pos}: ${tire.serial || 'ว่าง'} (${tire.brand || 'N/A'})`}
    >
      <div className="flex flex-col items-center justify-center h-full text-xs font-bold text-foreground">
        <span className={size === "dual" ? "text-[10px]" : "text-xs"}>{tire.pos}</span>
        {tire.brand && size === "single" && (
          <span className="text-[8px] opacity-75">{tire.brand.slice(0,3)}</span>
        )}
      </div>
      
      {/* Status indicators */}
      {tire.status === 'critical' && (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full border border-background animate-pulse" />
      )}
      {tire.status === 'warning' && (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-warning rounded-full border border-background" />
      )}
    </div>
  );
}

// Helper function to get tires by position
function getTiresByPosition(tirePositions: TirePosition[], position: string): TirePosition[] {
  return tirePositions.filter(tire => tire.pos === position);
}

// Status Legend Component (reusable)
export function TireStatusLegend() {
  return (
    <div className="flex justify-center gap-6 text-sm flex-wrap">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-success/20 border border-success rounded-sm"></div>
        <span className="text-muted-foreground">สภาพดี</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-warning/20 border border-warning rounded-sm"></div>
        <span className="text-muted-foreground">ควรเปลี่ยน</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-destructive/20 border border-destructive rounded-sm"></div>
        <span className="text-muted-foreground">เปลี่ยนด่วน</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-muted border border-muted-foreground rounded-sm"></div>
        <span className="text-muted-foreground">ว่าง</span>
      </div>
    </div>
  );
}