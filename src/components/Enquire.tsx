import { useState, type FormEvent } from "react";
import { villaUnits, contact } from "../data/sylvanor";
import { Reveal } from "./Reveal";

export function Enquire() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="enquire" className="bg-charcoal py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:px-10">
        <Reveal>
          <p className="mb-4 text-xs tracking-wide-luxe text-gold uppercase">Enquire</p>
          <h2 className="text-4xl leading-[0.95] font-black tracking-tight text-ivory uppercase md:text-5xl">
            Your gateway to an
            <br />
            <span className="font-accent font-normal lowercase italic">extraordinary</span> living
          </h2>
          <p className="mt-6 max-w-md text-sm text-ivory/60 leading-relaxed">
            Register your interest and our team will reach out to arrange a private preview of
            Sylvanor by Bluefin.
          </p>

          <div className="mt-12 space-y-3 text-sm text-ivory/70">
            <p>{contact.address}</p>
            <p>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="hover:text-gold">
                {contact.email}
              </a>
            </p>
            <p className="pt-2 text-xs text-ivory/40">{contact.rera}</p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          {submitted ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <p className="font-display text-xl text-gold">Thank you.</p>
              <p className="mt-3 max-w-xs text-sm text-ivory/70">
                Your enquiry has been received. Our team will be in touch shortly to arrange your
                private preview.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs tracking-wide text-ivory/60 uppercase">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  className="w-full border-b border-ivory/20 bg-transparent py-2 text-ivory outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wide text-ivory/60 uppercase">
                  Phone
                </label>
                <input
                  required
                  type="tel"
                  className="w-full border-b border-ivory/20 bg-transparent py-2 text-ivory outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wide text-ivory/60 uppercase">
                  Email
                </label>
                <input
                  required
                  type="email"
                  className="w-full border-b border-ivory/20 bg-transparent py-2 text-ivory outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs tracking-wide text-ivory/60 uppercase">
                  Villa of Interest
                </label>
                <select className="w-full border-b border-ivory/20 bg-transparent py-2 text-ivory outline-none focus:border-gold">
                  {villaUnits.map((u) => (
                    <option key={u.id} value={u.id} className="bg-ink">
                      Unit {u.code} — {u.totalArea}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="mt-4 w-full rounded-full border border-gold bg-gold py-3 text-xs tracking-wide-luxe text-ink uppercase transition-all duration-300 hover:scale-[1.02] hover:bg-gold-light"
              >
                Request a Private Preview
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
