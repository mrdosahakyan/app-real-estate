'use client';

import { buildingData, Apartment, Floor, formatPrice, getStatusColor } from '@/data/building';

interface DetailsPanelProps {
  selectedApartment: Apartment | null;
  selectedFloor: Floor | null;
  onClearSelection: () => void;
}

function StatusBadge({ status }: { status: Apartment['status'] }) {
  const colorMap = {
    available: 'bg-green-500/20 text-green-400 border-green-500/30',
    reserved: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    sold: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${colorMap[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function BuildingInfo() {
  const availableCount = buildingData.floors
    .flatMap((f) => f.apartments)
    .filter((a) => a.status === 'available').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">{buildingData.name}</h2>
        <p className="text-slate-400">{buildingData.address}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Total Floors</p>
          <p className="text-2xl font-bold text-white">{buildingData.totalFloors}</p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Apartments</p>
          <p className="text-2xl font-bold text-white">{buildingData.totalApartments}</p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 col-span-2">
          <p className="text-slate-400 text-sm">Available Units</p>
          <p className="text-2xl font-bold text-green-400">{availableCount}</p>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white">Legend</h3>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-500"></div>
            <span className="text-slate-300 text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-500"></div>
            <span className="text-slate-300 text-sm">Reserved</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-500"></div>
            <span className="text-slate-300 text-sm">Sold</span>
          </div>
        </div>
      </div>

      <p className="text-slate-500 text-sm">
        Click on a floor or apartment in the 3D view to see details.
      </p>
    </div>
  );
}

function FloorInfo({ floor, onClear }: { floor: Floor; onClear: () => void }) {
  const availableCount = floor.apartments.filter((a) => a.status === 'available').length;
  const totalArea = floor.apartments.reduce((sum, a) => sum + a.area, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm">Floor {floor.id}</p>
          <h2 className="text-2xl font-bold text-white">{floor.name}</h2>
        </div>
        <button
          onClick={onClear}
          className="text-slate-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Apartments</p>
          <p className="text-2xl font-bold text-white">{floor.apartments.length}</p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Available</p>
          <p className="text-2xl font-bold text-green-400">{availableCount}</p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 col-span-2">
          <p className="text-slate-400 text-sm">Total Area</p>
          <p className="text-2xl font-bold text-white">{totalArea} m²</p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white">Apartments on this floor</h3>
        {floor.apartments.map((apt) => (
          <div
            key={apt.id}
            className="bg-slate-800/30 rounded-lg p-3 flex items-center justify-between"
          >
            <div>
              <p className="text-white font-medium">Unit {apt.id.split('-').pop()}</p>
              <p className="text-slate-400 text-sm">
                {apt.rooms} room{apt.rooms > 1 ? 's' : ''} • {apt.area} m²
              </p>
            </div>
            <StatusBadge status={apt.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ApartmentInfo({ apartment, onClear }: { apartment: Apartment; onClear: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm">
            Floor {apartment.floor} • Unit {apartment.id.split('-').pop()}
          </p>
          <h2 className="text-2xl font-bold text-white">Apartment {apartment.id}</h2>
        </div>
        <button
          onClick={onClear}
          className="text-slate-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      <StatusBadge status={apartment.status} />

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Rooms</p>
          <p className="text-2xl font-bold text-white">{apartment.rooms}</p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-slate-400 text-sm">Area</p>
          <p className="text-2xl font-bold text-white">{apartment.area} m²</p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4 col-span-2">
          <p className="text-slate-400 text-sm">Price</p>
          <p className="text-2xl font-bold text-blue-400">{formatPrice(apartment.price)}</p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white">Features</h3>
        <ul className="space-y-2 text-slate-300">
          <li className="flex items-center gap-2">
            <span className="text-green-400">✓</span> Modern open floor plan
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-400">✓</span> Large windows with city view
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-400">✓</span> High-quality finishes
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-400">✓</span> Central heating & cooling
          </li>
        </ul>
      </div>

      {apartment.status === 'available' && (
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
          Schedule a Viewing
        </button>
      )}

      {apartment.status === 'reserved' && (
        <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
          Join Waiting List
        </button>
      )}
    </div>
  );
}

export default function DetailsPanel({
  selectedApartment,
  selectedFloor,
  onClearSelection,
}: DetailsPanelProps) {
  if (selectedApartment) {
    return <ApartmentInfo apartment={selectedApartment} onClear={onClearSelection} />;
  }

  if (selectedFloor) {
    return <FloorInfo floor={selectedFloor} onClear={onClearSelection} />;
  }

  return <BuildingInfo />;
}
