'use client';

import { useRef, useState } from 'react';
import { Mesh } from 'three';
import { Floor, Apartment } from '@/data/building';
import Apartment3D from './Apartment3D';

interface Floor3DProps {
  floor: Floor;
  selectedApartmentId: string | null;
  selectedFloorId: number | null;
  onSelectApartment: (apartment: Apartment) => void;
  onSelectFloor: (floorId: number) => void;
}

export default function Floor3D({
  floor,
  selectedApartmentId,
  selectedFloorId,
  onSelectApartment,
  onSelectFloor,
}: Floor3DProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const isFloorSelected = selectedFloorId === floor.id;
  const floorY = floor.id === 1 ? 0 : 1.25;

  return (
    <group position={[0, floorY, 0]}>
      {/* Floor plate (clickable base) */}
      <mesh
        ref={meshRef}
        position={[0, -0.05, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectFloor(floor.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[4.5, 0.1, 1.5]} />
        <meshStandardMaterial
          color={isFloorSelected ? '#1e40af' : hovered ? '#3b82f6' : '#64748b'}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Apartments on this floor */}
      {floor.apartments.map((apartment) => (
        <Apartment3D
          key={apartment.id}
          apartment={{
            ...apartment,
            position: [
              apartment.position[0],
              apartment.position[1] - floorY,
              apartment.position[2],
            ],
          }}
          isSelected={selectedApartmentId === apartment.id}
          onSelect={onSelectApartment}
        />
      ))}
    </group>
  );
}
