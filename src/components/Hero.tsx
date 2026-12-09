import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        className="hero-zoom absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/12558848/pexels-photo-12558848.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-ink-950/50 to-ink-950" />
      <div className="absolute inset-0 bg-ink-950/25" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="flex items-center justify-center gap-4">
          <span className="line-grow h-px w-14 bg-gold-400/70" />
          <p className="animate-fade-up text-[10px] uppercase tracking-widest2 text-gold-400">
            Est. 1988 &mdash; Private Real Estate
          </p>
          <span
            className="line-grow h-px w-14 bg-gold-400/70"
            style={{ transformOrigin: 'right' }}
          />
        </div>
        <h1 className="animate-fade-up delay-1 mt-10 font-serif text-5xl font-light text-sand-50 text-shadow-soft sm:text-6xl md:text-7xl lg:text-8xl">
          Where Address Becomes
          <em className="block italic text-gold-300">Legacy</em>
        </h1>
        <p className="animate-fade-up delay-2 mx-auto mt-9 max-w-2xl text-base font-light leading-relaxed text-sand-100/90 sm:text-lg">
          Ashcombe &amp; Co. represents the world&rsquo;s most discerning
          clients in the acquisition and discreet sale of exceptional
          residences &mdash; from oceanfront estates to sky-high penthouses.
        </p>
        <div className="animate-fade-up delay-3 mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#collections"
            className="shimmer w-full bg-gold-400 px-10 py-4 text-[11px] uppercase tracking-widest2 text-ink-950 transition-all duration-300 ease-luxe hover:bg-gold-300 sm:w-auto"
          >
            View the Collection
          </a>
          <a
            href="#contact"
            className="cta-line w-full border border-sand-50/40 px-10 py-4 text-[11px] uppercase tracking-widest2 text-sand-50 transition-all duration-300 ease-luxe hover:border-gold-400/60 hover:text-gold-300 sm:w-auto"
          >
            Request a Consultation
          </a>
        </div>
      </div>

      <a
        href="#collections"
        aria-label="Scroll to collections"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-gold-400/80 transition-colors hover:text-gold-300"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </a>
    </section>
  );
}
