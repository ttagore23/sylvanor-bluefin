import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, ContactShadows, useTexture } from "@react-three/drei";
import { EffectComposer, Vignette } from "@react-three/postprocessing";
import { RepeatWrapping, Vector3 } from "three";
import { plots, spineLength } from "./plotLayout";
import { VillaPlot } from "./VillaPlot";

const CAMERA_FROM = new Vector3(2, 34, 4);
const CAMERA_TO = new Vector3(16, 13, 20);

function CameraIntro({ onDone }: { onDone: () => void }) {
  const { camera } = useThree();
  const start = useRef<number | null>(null);
  const done = useRef(false);

  useFrame((_, delta) => {
    if (done.current) return;
    if (start.current === null) start.current = 0;
    start.current += delta;
    const t = Math.min(start.current / 1.8, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(CAMERA_FROM, CAMERA_TO, eased);
    camera.lookAt(0, 1, 0);
    if (t >= 1) {
      done.current = true;
      onDone();
    }
  });

  return null;
}

type Props = {
  activeUnitId: string;
  onSelect: (unitId: string) => void;
};

function Tree({ x, z, scale = 1 }: { x: number; z: number; scale?: number }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.64, 6]} />
        <meshStandardMaterial color="#5c4a34" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#4f6f47" roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0.15, 1.05, 0.1]} castShadow>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshStandardMaterial color="#5a7a4f" roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}

function Ground() {
  const [grass, road, paving] = useTexture([
    "/textures/grass.jpg",
    "/textures/road.jpg",
    "/textures/paving.jpg",
  ]);
  [grass, road, paving].forEach((t) => {
    t.wrapS = t.wrapT = RepeatWrapping;
  });
  grass.repeat.set(10, 10);
  road.repeat.set(1.5, 12);
  paving.repeat.set(1.2, 9);

  const half = spineLength / 2 + 3;

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial map={grass} roughness={1} />
      </mesh>

      <mesh position={[-12.6, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.8, half * 2 - 4]} />
        <meshStandardMaterial map={road} roughness={0.85} />
      </mesh>
      <mesh position={[12.6, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.8, half * 2 - 4]} />
        <meshStandardMaterial map={road} roughness={0.85} />
      </mesh>

      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.4, half * 2 - 4]} />
        <meshStandardMaterial color="#82a562" roughness={1} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[1.15, half * 2 - 4]} />
        <meshStandardMaterial map={paving} roughness={0.9} />
      </mesh>
    </>
  );
}

export function SitePlanScene({ activeUnitId, onSelect }: Props) {
  const [introDone, setIntroDone] = useState(false);
  const half = spineLength / 2 + 3;
  const trees = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let z = -half + 3; z <= half - 3; z += 2.4) {
      pts.push([-5 + (Math.random() - 0.5) * 0.6, z + (Math.random() - 0.5) * 0.6, 0.85 + Math.random() * 0.3]);
      pts.push([5 + (Math.random() - 0.5) * 0.6, z + (Math.random() - 0.5) * 0.6, 0.85 + Math.random() * 0.3]);
    }
    return pts;
  }, [half]);

  return (
    <>
      <color attach="background" args={["#dcd0b4"]} />
      <fog attach="fog" args={["#dcd0b4", 26, 50]} />

      <ambientLight intensity={0.55} color="#cdd8ea" />
      <directionalLight
        position={[14, 12, -6]}
        intensity={2.1}
        color="#ffdcae"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight position={[-12, 8, 10]} intensity={0.35} color="#8fa3c9" />

      <Ground />

      {/* plaza */}
      <mesh position={[0, 0.025, 0]} receiveShadow>
        <cylinderGeometry args={[2.8, 2.8, 0.03, 40]} />
        <meshStandardMaterial color="#e2dcc5" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow>
        <coneGeometry args={[0.16, 0.85, 6]} />
        <meshStandardMaterial color="#b4924c" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* clubhouse */}
      <group position={[0, 0, -half + 2]}>
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 1.7, 2.6]} />
          <meshStandardMaterial color="#3f3a33" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.78, 0]} castShadow>
          <boxGeometry args={[5.1, 0.08, 3.1]} />
          <meshStandardMaterial color={"#efe8d9"} roughness={0.5} />
        </mesh>
      </group>

      {/* courts */}
      <mesh position={[-1.7, 0.02, half - 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.2, 3.6]} />
        <meshStandardMaterial color="#3a6e63" roughness={0.8} />
      </mesh>
      <mesh position={[1.7, 0.02, half - 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.2, 3.6]} />
        <meshStandardMaterial color="#7a4f3a" roughness={0.8} />
      </mesh>

      {trees.map(([x, z, s], i) => (
        <Tree key={i} x={x} z={z} scale={s} />
      ))}

      {plots.map((plot) => (
        <VillaPlot
          key={plot.id}
          plot={plot}
          active={plot.unitId === activeUnitId}
          onSelect={onSelect}
        />
      ))}

      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.45}
        scale={40}
        blur={2.4}
        far={6}
        resolution={1024}
      />

      <EffectComposer>
        <Vignette eskil={false} offset={0.15} darkness={0.5} />
      </EffectComposer>

      {!introDone && <CameraIntro onDone={() => setIntroDone(true)} />}
      {introDone && (
        <OrbitControls
          makeDefault
          enablePan={false}
          minDistance={14}
          maxDistance={32}
          minPolarAngle={0.5}
          maxPolarAngle={1.3}
          autoRotate
          autoRotateSpeed={1.8}
        />
      )}
    </>
  );
}
