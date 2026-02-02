'use client';

import { useRef, useEffect, useState } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { buildingData, Apartment, Floor } from '@/data/building';
import Floor3D from './Floor3D';

interface Building3DProps {
  selectedApartmentId: string | null;
  selectedFloorId: number | null;
  onSelectApartment: (apartment: Apartment) => void;
  onSelectFloor: (floorId: number) => void;
  onClearSelection: () => void;
}

function CameraController({
  selectedApartmentId,
  selectedFloorId,
  controlsRef,
}: {
  selectedApartmentId: string | null;
  selectedFloorId: number | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const [isAnimating, setIsAnimating] = useState(false);
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const prevSelectionRef = useRef<string | null>(null);

  // Trigger animation when selection changes
  useEffect(() => {
    const currentSelection = selectedApartmentId || (selectedFloorId ? `floor-${selectedFloorId}` : null);

    // Only animate if selection actually changed
    if (currentSelection === prevSelectionRef.current) return;
    prevSelectionRef.current = currentSelection;

    if (selectedApartmentId) {
      // Find the apartment and zoom to it
      for (const floor of buildingData.floors) {
        const apt = floor.apartments.find((a) => a.id === selectedApartmentId);
        if (apt) {
          const [x, y, z] = apt.position;
          targetLookAt.current.set(x, y, z);
          targetPosition.current.set(x + 2.5, y + 1.5, z + 3);
          setIsAnimating(true);
          break;
        }
      }
    } else if (selectedFloorId) {
      // Zoom to floor
      const floorY = selectedFloorId === 1 ? 0.5 : 1.75;
      targetLookAt.current.set(0, floorY, 0);
      targetPosition.current.set(4, floorY + 2, 5);
      setIsAnimating(true);
    } else if (prevSelectionRef.current !== null) {
      // Reset to overview (only if we had a previous selection)
      targetLookAt.current.set(0, 1, 0);
      targetPosition.current.set(6, 4, 6);
      setIsAnimating(true);
    }
  }, [selectedApartmentId, selectedFloorId]);

  // Animate camera smoothly only when needed
  useFrame(() => {
    if (!isAnimating || !controlsRef.current) return;

    // Smoothly interpolate camera position
    camera.position.lerp(targetPosition.current, 0.08);
    controlsRef.current.target.lerp(targetLookAt.current, 0.08);
    controlsRef.current.update();

    // Check if we've reached the target (close enough)
    const positionDistance = camera.position.distanceTo(targetPosition.current);
    const targetDistance = controlsRef.current.target.distanceTo(targetLookAt.current);

    if (positionDistance < 0.01 && targetDistance < 0.01) {
      setIsAnimating(false);
    }
  });

  return null;
}

function BuildingScene({
  selectedApartmentId,
  selectedFloorId,
  onSelectApartment,
  onSelectFloor,
  onClearSelection,
}: Building3DProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  return (
    <>
      {/* Camera animation controller */}
      <CameraController
        selectedApartmentId={selectedApartmentId}
        selectedFloorId={selectedFloorId}
        controlsRef={controlsRef}
      />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <directionalLight position={[-10, 10, -5]} intensity={0.5} />

      {/* Ground - click to reset */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 0]}
        receiveShadow
        onClick={onClearSelection}
      >
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Building base - click to reset */}
      <mesh position={[0, -0.05, 0]} onClick={onClearSelection}>
        <boxGeometry args={[5, 0.1, 2]} />
        <meshStandardMaterial color="#475569" />
      </mesh>

      {/* Floors */}
      {buildingData.floors.map((floor: Floor) => (
        <Floor3D
          key={floor.id}
          floor={floor}
          selectedApartmentId={selectedApartmentId}
          selectedFloorId={selectedFloorId}
          onSelectApartment={onSelectApartment}
          onSelectFloor={onSelectFloor}
        />
      ))}

      {/* Roof - click to reset */}
      <mesh position={[0, 2.5, 0]} onClick={onClearSelection}>
        <boxGeometry args={[4.8, 0.15, 1.7]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Camera controls */}
      <OrbitControls
        ref={controlsRef}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={2}
        maxDistance={15}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
      />
    </>
  );
}

export default function Building3D(props: Building3DProps) {
  return (
    <Canvas
      camera={{ position: [6, 4, 6], fov: 50 }}
      className="w-full h-full"
      style={{ background: 'linear-gradient(to bottom, #0f172a, #1e293b)' }}
    >
      <BuildingScene {...props} />
    </Canvas>
  );
}
