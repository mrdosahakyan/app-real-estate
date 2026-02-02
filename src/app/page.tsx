'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { buildingData, Apartment, Floor } from '@/data/building';
import DetailsPanel from '@/components/DetailsPanel';

// Dynamic import to avoid SSR issues with Three.js
const Building3D = dynamic(() => import('@/components/Building3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-900">
      <div className="text-white text-lg">Loading 3D View...</div>
    </div>
  ),
});

export default function Home() {
  const [selectedApartmentId, setSelectedApartmentId] = useState<string | null>(null);
  const [selectedFloorId, setSelectedFloorId] = useState<number | null>(null);

  const selectedApartment = useMemo(() => {
    if (!selectedApartmentId) return null;
    for (const floor of buildingData.floors) {
      const apt = floor.apartments.find((a) => a.id === selectedApartmentId);
      if (apt) return apt;
    }
    return null;
  }, [selectedApartmentId]);

  const selectedFloor = useMemo(() => {
    if (!selectedFloorId) return null;
    return buildingData.floors.find((f) => f.id === selectedFloorId) || null;
  }, [selectedFloorId]);

  const handleSelectApartment = (apartment: Apartment) => {
    setSelectedApartmentId(apartment.id);
    setSelectedFloorId(null);
  };

  const handleSelectFloor = (floorId: number) => {
    setSelectedFloorId(floorId);
    setSelectedApartmentId(null);
  };

  const handleClearSelection = () => {
    setSelectedApartmentId(null);
    setSelectedFloorId(null);
  };

  return (
    <main className="min-h-screen bg-slate-900 flex flex-col lg:flex-row">
      {/* 3D Canvas - Left Side */}
      <div className="w-full lg:w-2/3 h-[50vh] lg:h-screen relative">
        <Building3D
          selectedApartmentId={selectedApartmentId}
          selectedFloorId={selectedFloorId}
          onSelectApartment={handleSelectApartment}
          onSelectFloor={handleSelectFloor}
          onClearSelection={handleClearSelection}
        />

        {/* Overlay instructions */}
        <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-lg px-4 py-2 text-slate-300 text-sm">
          <span className="text-slate-400">Controls:</span> Drag to rotate • Scroll to zoom • Click to select
        </div>
      </div>

      {/* Details Panel - Right Side */}
      <div className="w-full lg:w-1/3 h-[50vh] lg:h-screen bg-slate-900 border-l border-slate-800 overflow-y-auto">
        <div className="p-6 lg:p-8">
          <DetailsPanel
            selectedApartment={selectedApartment}
            selectedFloor={selectedFloor}
            onClearSelection={handleClearSelection}
          />
        </div>
      </div>
    </main>
  );
}
