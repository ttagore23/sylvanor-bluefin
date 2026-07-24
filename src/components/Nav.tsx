import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#masterplan", label: "Master Plan" },
  { href: "#villas", label: "Villas" },
  { href: "#amenities", label: "Amenities" },
  { href: "#gallery", label: "Gallery" },
  { href: "#enquire", label: "Enquire" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/95 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="font-display text-lg tracking-[0.15em] text-ivory">
          SYLVANOR <span className="text-gold">BY BLUEFIN</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-wide-luxe text-ivory/80 uppercase transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          className="text-ivory md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 bg-ink px-6 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm tracking-wide-luxe text-ivory/80 uppercase hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
