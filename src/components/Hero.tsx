import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { project } from "../data/sylvanor";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.7, 0.15]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-ink"
    >
      <motion.img
        src="/images/hero-cover.jpg"
        alt="Sylvanor by Bluefin"
        style={{ y, opacity }}
        className="absolute inset-0 h-[120%] w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />

      <div className="relative z-10 flex w-full items-start justify-between px-6 pt-8 md:px-10 md:pt-10">
        <p className="text-xs tracking-wide-luxe text-ivory/70 uppercase">
          Architectural Real Estate · Hyderabad
        </p>
        <p className="text-right text-xs tracking-wide-luxe text-ivory/70 uppercase">
          {project.developer}
          <br />— {project.location}
        </p>
      </div>

      <div className="relative z-10 w-full px-6 pb-16 md:px-10 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-4 text-xs tracking-wide-luxe text-gold uppercase"
        >
          Never Before Invitation
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="max-w-4xl text-5xl leading-[0.95] font-black tracking-tight text-ivory uppercase sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Luxury opens its
          <br />
          <span className="font-accent font-normal lowercase italic">doors</span> to a select
          few.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-8 max-w-md font-accent text-xl text-ivory/80 italic md:text-2xl"
        >
          Just 14 ultra-luxury limited-edition villas, tucked within a private sanctuary in
          Mokila, Hyderabad.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#villas"
            className="rounded-full border border-gold bg-gold px-8 py-3 text-xs tracking-wide-luxe text-ink uppercase transition-all duration-300 hover:scale-[1.03] hover:bg-gold-light"
          >
            Explore Villas
          </a>
          <a
            href="#enquire"
            className="rounded-full border border-ivory/40 px-8 py-3 text-xs tracking-wide-luxe text-ivory uppercase transition-all duration-300 hover:scale-[1.03] hover:border-gold hover:text-gold"
          >
            Request a Tour
          </a>
        </motion.div>
      </div>

      <a
        href="#overview"
        className="absolute right-6 bottom-8 z-10 text-ivory/70 hover:text-gold md:right-10"
        aria-label="Scroll down"
      >
        <ChevronDown className="animate-bounce" />
      </a>
    </section>
  );
}
