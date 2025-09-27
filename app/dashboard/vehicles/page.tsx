// app/dashboard/vehicles/page.tsx

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  Truck, 
  Search, 
  Filter,
  Plus,
  History,
  FileText,
  ArrowLeft,
  RotateCcw
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

// Import separated components
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { MobileBreadcrumb } from "@/components/vehicles/MobileBreadcrumb";
import { TireDetailsPanel } from "@/components/vehicles/TireDetailsPanel";
import { 
  MaintenanceDialog, 
  TireReplaceDialog, 
  HistoryDialog 
} from "@/components/vehicles/MaintenanceDialogs";
import { TireRotationDialog } from "@/components/vehicles/TireRotationDialog";
import { TireStatusLegend, VehicleVisualization } from "@/components/vehicles/VehicleVisualization";

// Import mock data and types
import { 
  vehicles, 
  tirePositions, 
  warehouseTires, 
  maintenanceHistory,
  type Vehicle,
  type TirePosition
} from "@/components/vehicles/mockData";

// Mobile stepper steps
type MobileStep = 'vehicles' | 'visualization' | 'tire-detail';

export default function VehiclesPage() {
  const isMobile = useIsMobile();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(vehicles[0]);
  const [selectedTirePosition, setSelectedTirePosition] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [showMaintenanceDialog, setShowMaintenanceDialog] = useState(false);
  const [showTireReplaceDialog, setShowTireReplaceDialog] = useState(false);
  const [showTireRotationDialog, setShowTireRotationDialog] = useState(false);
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
                    onClick={() => setShowTireRotationDialog(true)}
                    className="text-info border-info/30 hover:bg-info/10"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    สลับยาง
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowHistoryDialog(true)}
                  >
                    <History className="h-4 w-4 mr-2" />
                    ประวัติ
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
                  vehicle={selectedVehicle}
                  onReplace={() => setShowTireReplaceDialog(true)}
                  onMaintenance={() => setShowMaintenanceDialog(true)}
                  onRotation={() => setShowTireRotationDialog(true)}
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
          tire={selectedTireData}
        />

        <TireReplaceDialog 
          open={showTireReplaceDialog}
          onOpenChange={setShowTireReplaceDialog}
          vehicle={selectedVehicle}
          currentTire={selectedTireData}
          warehouseTires={warehouseTires}
        />

        <TireRotationDialog 
          open={showTireRotationDialog}
          onOpenChange={setShowTireRotationDialog}
          vehicle={selectedVehicle}
          tirePositions={tirePositions[selectedVehicle.id] || []}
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
      <MobileBreadcrumb 
        mobileStep={mobileStep}
        selectedVehicle={selectedVehicle}
        selectedTirePosition={selectedTirePosition}
        onBackToVehicles={handleBackToVehicles}
        onBackToVisualization={handleBackToVisualization}
        isMobile={isMobile}
      />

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
                  <Truck className="h-5 w-5" />
                  <span className="text-xs">บำรุงรักษา</span>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setShowTireRotationDialog(true)}
                  className="flex flex-col gap-1 h-auto py-3 text-info border-info/30 hover:bg-info/10"
                >
                  <RotateCcw className="h-5 w-5" />
                  <span className="text-xs">สลับยาง</span>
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
              <TireDetailsPanel 
                tire={selectedTireData}
                vehicle={selectedVehicle}
                onReplace={() => setShowTireReplaceDialog(true)}
                onMaintenance={() => setShowMaintenanceDialog(true)}
                onRotation={() => setShowTireRotationDialog(true)}
                mobile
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
        tire={selectedTireData}
      />

      <TireReplaceDialog 
        open={showTireReplaceDialog}
        onOpenChange={setShowTireReplaceDialog}
        vehicle={selectedVehicle}
        currentTire={selectedTireData}
        warehouseTires={warehouseTires}
      />

      <TireRotationDialog 
        open={showTireRotationDialog}
        onOpenChange={setShowTireRotationDialog}
        vehicle={selectedVehicle}
        tirePositions={tirePositions[selectedVehicle.id] || []}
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