import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Sparkles, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { FUNNEL_DATA, FunnelSegment } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

interface Funnel3DProps {
  onHoverSegment: (id: string | null) => void;
  activeSegmentId: string | null;
}

const SEGMENT_LENGTH = 1.5;
const SEGMENT_GAP = 0.15;
const DISTANCE = SEGMENT_LENGTH + SEGMENT_GAP;

const GEOMETRY_CONFIG = [
  // 0: Exposição (Right)
  { rTop: 2.8, rBot: 2.2, x: DISTANCE * 3 },
  // 1: Atenção
  { rTop: 2.2, rBot: 1.6, x: DISTANCE * 2 },
  // 2: Interesse
  { rTop: 1.6, rBot: 1.1, x: DISTANCE * 1 },
  // 3: Qualificação (Center)
  { rTop: 1.1, rBot: 1.1, x: 0 },
  // 4: Compromisso
  { rTop: 1.1, rBot: 1.6, x: -DISTANCE * 1 },
  // 5: Decisão
  { rTop: 1.6, rBot: 2.2, x: -DISTANCE * 2 },
  // 6: Retenção (Left)
  { rTop: 2.2, rBot: 2.8, x: -DISTANCE * 3 },
];

function Segment({ 
  segment, 
  config, 
  isActive, 
  onHover 
}: { 
  segment: FunnelSegment; 
  config: typeof GEOMETRY_CONFIG[0];
  isActive: boolean;
  onHover: (id: string | null) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Hover animation
  useFrame((state, delta) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshPhysicalMaterial;
      const targetEmissiveIntensity = isActive ? 0.8 : 0.15;
      const targetScale = isActive ? 1.02 : 1.0;
      
      material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, targetEmissiveIntensity, delta * 5);
      
      const currentScale = meshRef.current.scale.x;
      const newScale = THREE.MathUtils.lerp(currentScale, targetScale, delta * 5);
      meshRef.current.scale.set(newScale, newScale, newScale);
      
      // Hover subtle lift
      if (isActive) {
        meshRef.current.position.y = THREE.MathUtils.lerp(
          meshRef.current.position.y,
          0.1,
          delta * 4
        );
      } else {
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, 0, delta * 4);
      }
    }
  });

  return (
    <group position={[config.x, 0, 0]}>
      <mesh
        ref={meshRef}
        rotation={[0, 0, -Math.PI / 2]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(segment.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onHover(isActive ? null : segment.id);
        }}
      >
        <cylinderGeometry args={[config.rTop, config.rBot, SEGMENT_LENGTH, 64]} />
        <meshPhysicalMaterial
          color="#1a0000"
          emissive="#ff0000"
          emissiveIntensity={0.15}
          transparent
          opacity={0.85}
          roughness={0.15}
          metalness={0.8}
          transmission={0.9}
          ior={1.5}
          thickness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
        {/* Glow Edges */}
        <Edges scale={1.01} threshold={15} color={isActive ? "#ff3333" : "#aa0000"} />
      </mesh>
      
      {/* 3D Label - Branco e Destacado */}
      <Html position={[0, Math.max(config.rTop, config.rBot) + 0.5, 0]} center zIndexRange={[100, 0]}>
        <div className={cn(
          "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none select-none",
          isActive ? "opacity-100 scale-110" : "opacity-80 scale-100"
        )}>
          <div className="text-white font-sans text-[12px] md:text-[14px] uppercase tracking-widest font-bold whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
            {segment.name}
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function Funnel3D({ onHoverSegment, activeSegmentId }: Funnel3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Less responsive parallax effect on mouse move
  useFrame((state) => {
    if (groupRef.current) {
      const targetX = (state.pointer.x * Math.PI) / 64;
      const targetY = -(state.pointer.y * Math.PI) / 64;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.02);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetY, 0.02);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ff8888" />
      <pointLight position={[0, -5, 5]} intensity={0.5} color="#ff0000" />
      
      {/* Immersive Particle System */}
      <Sparkles count={3000} scale={25} size={1.5} speed={0.8} opacity={0.5} color="#ff4444" />
      
      <group ref={groupRef} position={[0, 0, 0]}>
        {FUNNEL_DATA.map((segment, index) => (
          <Segment 
            key={segment.id}
            segment={segment}
            config={GEOMETRY_CONFIG[index]}
            isActive={activeSegmentId === segment.id}
            onHover={onHoverSegment}
          />
        ))}
      </group>

      <EffectComposer disableNormalPass>
        {/* Usar luminância controlada para evitar flashes agressivos */}
        <Bloom 
          luminanceThreshold={1.5}
          luminanceSmoothing={0.9} 
          intensity={0.6} 
          mipmapBlur 
        />
      </EffectComposer>
    </>
  );
}
