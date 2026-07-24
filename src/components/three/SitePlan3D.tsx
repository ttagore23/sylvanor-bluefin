import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Move3d } from "lucide-react";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { SitePlanScene } from "./SitePlanScene";

type Props = {
  activeUnitId: string;
  onSelect: (unitId: string) => void;
};

export function SitePlan3D({ activeUnitId, onSelect }: Props) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-ivory/10">
      <Canvas
        shadows
        camera={{ position: [2, 34, 4], fov: 40 }}
        gl={{ toneMapping: ACESFilmicToneMapping, outputColorSpace: SRGBColorSpace, antialias: true }}
      >
        <Suspense fallback={null}>
          <SitePlanScene activeUnitId={activeUnitId} onSelect={onSelect} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-[10px] tracking-wide-luxe text-ivory/80 uppercase">
        <Move3d size={13} className="text-gold" />
        Drag to orbit · Click a villa
      </div>
    </div>
  );
}
