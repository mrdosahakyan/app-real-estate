'use client';

import { useRef, useState } from 'react';
import { Mesh } from 'three';
import { Apartment, getStatusColor } from '@/data/building';

interface Apartment3DProps {
  apartment: Apartment;
  isSelected: boolean;
  onSelect: (apartment: Apartment) => void;
}

export default function Apartment3D({ apartment, isSelected, onSelect }: Apartment3DProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const baseColor = getStatusColor(apartment.status);
  const currentColor = isSelected ? '#3b82f6' : hovered ? '#60a5fa' : baseColor;

  return (
    <mesh
      ref={meshRef}
      position={apartment.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(apartment);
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
      scale={isSelected ? 1.05 : hovered ? 1.02 : 1}
    >
      <boxGeometry args={[0.9, 0.8, 0.8]} />
      <meshStandardMaterial
        color={currentColor}
        transparent
        opacity={apartment.status === 'sold' ? 0.6 : 0.9}
      />
    </mesh>
  );
}
