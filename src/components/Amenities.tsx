import { amenities } from "../data/sylvanor";
import { Reveal } from "./Reveal";
import { FullBleedImage } from "./FullBleedImage";

const clubs = ["Quantum Club", "Klub Nexus"] as const;
const clubImages: Record<(typeof clubs)[number], string> = {
  "Quantum Club": "/images/quantum-club.jpg",
  "Klub Nexus": "/images/quantum-klub.jpg",
};
const clubBlurb: Record<(typeof clubs)[number], string> = {
  "Quantum Club": "More than a sports arena — unleashing energy in motion and passion in skill.",
  "Klub Nexus": "The perfect confluence of leisure and pleasure, with best-in-class wellness & recreation.",
};

export function Amenities() {
  return (
    <section id="amenities" className="bg-charcoal">
      <div className="px-6 pt-24 pb-16 md:px-10 md:pt-32">
        <Reveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">Exquisite Amenities</p>
          <h2 className="max-w-2xl text-4xl leading-[0.95] font-black tracking-tight text-ivory uppercase md:text-6xl">
            A state-of-the-art{" "}
            <span className="font-accent font-normal lowercase italic">sanctuary</span>,
            exclusively yours
          </h2>
        </Reveal>
      </div>

      {clubs.map((club, i) => (
        <div key={club}>
          <FullBleedImage src={clubImages[club]} alt={club} className="h-[55vh] md:h-[80vh]" />
          <Reveal delay={i * 0.05} className="px-6 py-16 md:px-10">
            <div className="mx-auto max-w-4xl">
              <h3 className="font-display text-3xl text-ivory">{club}</h3>
              <p className="mt-2 max-w-xl text-ivory/60">{clubBlurb[club]}</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-3">
                {amenities
                  .filter((a) => a.club === club)
                  .map((a) => (
                    <li key={a.name} className="text-sm text-ivory/85">
                      <span className="mr-2 text-gold">—</span>
                      {a.name}
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        </div>
      ))}

      <div className="pb-24 md:pb-32" />
    </section>
  );
}
