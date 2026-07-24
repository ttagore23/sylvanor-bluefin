import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { RepeatWrapping, type Group } from "three";
import type { Plot } from "./plotLayout";

const WOOD = "#8a6b4a";
const ROOF = "#efe8d9";
const GLASS = "#7d95ab";

type Props = {
  plot: Plot;
  active: boolean;
  onSelect: (unitId: string) => void;
};

export function VillaPlot({ plot, active, onSelect }: Props) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const paving = useTexture("/textures/paving.jpg");
  paving.wrapS = paving.wrapT = RepeatWrapping;
  paving.repeat.set(1.4, 1.4);

  const groundH = plot.height * 0.52;
  const upperH = plot.height * 0.48;
  const roofOverhang = 0.35;

  useFrame(() => {
    if (!groupRef.current) return;
    const target = hovered || active ? 0.16 : 0;
    groupRef.current.position.y += (target - groupRef.current.position.y) * 0.15;
  });

  return (
    <group position={[plot.x, 0, plot.z]}>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[plot.width + 0.7, 0.03, plot.depth + 0.9]} />
        <meshStandardMaterial map={paving} color={active ? "#e6c988" : "#ffffff"} roughness={0.95} />
      </mesh>

      <group
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(plot.unitId);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* ground floor */}
        <mesh position={[0, groundH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[plot.width, groundH, plot.depth]} />
          <meshStandardMaterial color={plot.facade} roughness={0.85} metalness={0.05} />
        </mesh>

        {/* upper floor, slightly inset */}
        <mesh position={[0, groundH + upperH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[plot.width * 0.88, upperH, plot.depth * 0.88]} />
          <meshStandardMaterial color={plot.facade} roughness={0.85} metalness={0.05} />
        </mesh>

        {/* glass ribbon at top of ground floor */}
        <mesh position={[0, groundH * 0.78, 0]}>
          <boxGeometry args={[plot.width * 1.01, groundH * 0.32, plot.depth * 1.01]} />
          <meshPhysicalMaterial
            color={GLASS}
            roughness={0.1}
            metalness={0.2}
            transmission={0.6}
            thickness={0.3}
          />
        </mesh>

        {/* wood accent screen */}
        <mesh position={[-plot.width * 0.32, groundH + upperH / 2, plot.depth * 0.5]} castShadow>
          <boxGeometry args={[plot.width * 0.34, upperH * 0.96, 0.06]} />
          <meshStandardMaterial color={WOOD} roughness={0.7} />
        </mesh>

        {/* cantilevered roof slab */}
        <mesh position={[0, groundH + upperH + 0.06, 0]} castShadow receiveShadow>
          <boxGeometry
            args={[plot.width + roofOverhang, 0.09, plot.depth + roofOverhang]}
          />
          <meshStandardMaterial color={ROOF} roughness={0.5} />
        </mesh>
      </group>

      {(hovered || active) && (
        <Html position={[0, plot.height + 0.7, 0]} center distanceFactor={14}>
          <div className="pointer-events-none rounded-sm bg-ink/90 px-2 py-1 text-[10px] tracking-wide-luxe text-gold uppercase whitespace-nowrap">
            Unit {plot.unitId.toUpperCase()}
          </div>
        </Html>
      )}
    </group>
  );
}
