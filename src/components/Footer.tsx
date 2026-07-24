import { contact } from "../data/sylvanor";

export function Footer() {
  return (
    <footer className="bg-ink py-10">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ivory/10 pb-8 md:flex-row md:items-center">
          <p className="font-display text-sm tracking-[0.15em] text-ivory">
            SYLVANOR <span className="text-gold">BY BLUEFIN</span>
          </p>
          <p className="text-xs text-ivory/40">{contact.rera}</p>
        </div>
        <p className="mt-6 text-[11px] leading-relaxed text-ivory/30">
          Bluefin Constructions. This is a conceptual site built from project brochure materials
          and is not a legal offering. Facilities, layout, specifications, plans, images and
          walkthroughs are indicative — the promoter reserves the right to change, alter, add or
          delete any of the same.
        </p>
      </div>
    </footer>
  );
}
