import { project, locationHighlights } from "../data/sylvanor";
import { Reveal } from "./Reveal";
import { FullBleedImage } from "./FullBleedImage";

export function Overview() {
  return (
    <section id="overview" className="bg-ivory">
      <div className="px-6 py-24 md:px-10 md:py-32">
        <Reveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">Never Before Lifestyle</p>
          <h2 className="text-5xl leading-[0.95] font-black tracking-tight text-ink uppercase md:text-6xl">
            A <span className="font-accent font-normal lowercase italic">symphony</span>
            <br />
            of creative synergy
          </h2>
          <p className="mt-6 max-w-md font-accent text-xl text-stone italic">
            "We don't just build homes — we proffer experiences."
          </p>
          <p className="mt-6 max-w-2xl text-stone leading-relaxed">
            At Bluefin Constructions, we create bespoke worlds where architectural brilliance
            and nature's splendour blend seamlessly, and every minute detail is a harmonious
            celebration of luxury. Sylvanor by Bluefin, with its attention to the finest
            nuances, is set to become the crown jewel of the City of Hyderabad.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            {project.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl text-gold">{s.value}</p>
                <p className="mt-1 text-xs text-stone uppercase tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <FullBleedImage src="/images/lifestyle-banner.jpg" alt="Sylvanor lifestyle" />

      <div className="px-6 py-24 md:px-10 md:py-32">
        <Reveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">
            Never Before Location Advantages
          </p>
          <h3 className="text-3xl font-black text-ink uppercase md:text-4xl">Mokila, Hyderabad</h3>
          <p className="mt-4 max-w-xl text-stone leading-relaxed">
            A distinguished domain close to every marquee development the city has to offer.
          </p>
          <ul className="mt-8 max-w-xl divide-y divide-stone/15">
            {locationHighlights.map((l) => (
              <li key={l.place} className="flex items-center justify-between py-4">
                <span className="text-ink">{l.place}</span>
                <span className="font-display text-gold">{l.time}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
