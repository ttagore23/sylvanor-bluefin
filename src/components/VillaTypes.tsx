import { AnimatePresence, motion } from "framer-motion";
import { villaUnits, villaProgram } from "../data/sylvanor";
import { Reveal } from "./Reveal";

type Props = {
  activeId: string;
  onSelect: (unitId: string) => void;
};

export function VillaTypes({ activeId, onSelect }: Props) {
  const active = villaUnits.find((u) => u.id === activeId) ?? villaUnits[0];

  return (
    <section id="villas" className="bg-ivory py-24 md:py-32">
      <div className="px-6 md:px-10">
        <Reveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">Unit Plans</p>
          <h2 className="max-w-2xl text-4xl leading-[0.95] font-black tracking-tight text-ink uppercase md:text-6xl">
            The <span className="font-accent font-normal lowercase italic">pinnacle</span>
            <br />
            of refined taste
          </h2>
        </Reveal>

        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap gap-3">
          {villaUnits.map((u) => (
            <button
              key={u.id}
              onClick={() => onSelect(u.id)}
              className={`rounded-full border px-6 py-2 text-sm tracking-wide transition-all duration-300 hover:scale-[1.04] ${
                u.id === activeId
                  ? "border-gold bg-gold text-ink"
                  : "border-stone/30 text-stone hover:border-gold hover:text-gold"
              }`}
            >
              Unit {u.code}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-14 h-[60vh] w-full overflow-hidden md:h-[85vh]">
        <AnimatePresence mode="wait">
          <motion.img
            key={active.exterior}
            src={active.exterior}
            alt={`Unit ${active.code} exterior`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      <div className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl text-ink">Unit {active.code}</h3>
            <p className="mt-1 text-sm tracking-wide-luxe text-gold uppercase">{active.facing}</p>

            <div className="mt-6 flex gap-10 border-y border-stone/20 py-6">
              <div>
                <p className="text-xs text-stone uppercase tracking-wide">Total Area</p>
                <p className="mt-1 font-display text-xl text-ink">{active.totalArea}</p>
              </div>
              <div>
                <p className="text-xs text-stone uppercase tracking-wide">Plot Size</p>
                <p className="mt-1 font-display text-xl text-ink">{active.plotSize}</p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {villaProgram.map((floor) => (
                <div key={floor.floor}>
                  <p className="text-xs tracking-wide-luxe text-gold uppercase">{floor.floor}</p>
                  <p className="mt-2 text-sm text-stone leading-relaxed">
                    {floor.rooms.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.img
              key={active.floorPlan}
              src={active.floorPlan}
              alt={`Unit ${active.code} floor plan`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full object-contain"
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
