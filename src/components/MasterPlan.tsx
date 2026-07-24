import { masterPlanFeatures } from "../data/sylvanor";
import { SitePlan3D } from "./three/SitePlan3D";
import { Reveal } from "./Reveal";

type Props = {
  activeUnitId: string;
  onSelectUnit: (unitId: string) => void;
};

export function MasterPlan({ activeUnitId, onSelectUnit }: Props) {
  return (
    <section id="masterplan" className="bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">Master Plan</p>
          <h2 className="max-w-2xl text-4xl leading-[0.95] font-black tracking-tight text-ivory uppercase md:text-6xl">
            A framework inspired by the
            <br />
            <span className="font-accent font-normal lowercase italic">rhythm</span> of life
          </h2>
          <p className="mt-4 max-w-xl text-sm text-ivory/50">
            An illustrative 3D layout of the 14-villa community — orbit around it and click a
            villa to jump straight to its plan.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SitePlan3D activeUnitId={activeUnitId} onSelect={onSelectUnit} />
          </div>
          <ol className="space-y-4">
            {masterPlanFeatures.map((f) => (
              <li key={f.number} className="flex items-start gap-4">
                <span className="font-display text-sm text-gold">
                  {String(f.number).padStart(2, "0")}
                </span>
                <span className="text-sm text-ivory/85">{f.label}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
