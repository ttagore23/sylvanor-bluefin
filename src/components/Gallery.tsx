import { gallery } from "../data/sylvanor";
import { Reveal } from "./Reveal";
import { FullBleedImage } from "./FullBleedImage";

const curated = gallery.slice(0, 8);

export function Gallery() {
  return (
    <section id="gallery" className="bg-ivory">
      <div className="px-6 pt-24 pb-16 md:px-10 md:pt-32">
        <Reveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">Gallery</p>
          <h2 className="max-w-2xl text-4xl leading-[0.95] font-black tracking-tight text-ink uppercase md:text-6xl">
            Where every corner is a
            <br />
            <span className="font-accent font-normal lowercase italic">luxurious</span> saga
          </h2>
        </Reveal>
      </div>

      <div className="space-y-2">
        {curated.map((src) => (
          <FullBleedImage key={src} src={src} alt="Sylvanor by Bluefin" className="h-[50vh] md:h-[70vh]" />
        ))}
      </div>

      <div className="pb-24 md:pb-32" />
    </section>
  );
}
