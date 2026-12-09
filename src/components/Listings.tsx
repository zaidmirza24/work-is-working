import { BedDouble, Bath, Maximize, ArrowUpRight } from 'lucide-react';
import { listings } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export default function Listings() {
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  return (
    <section id="collections" className="relative bg-ink-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          ref={headerRef}
          className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-[11px] uppercase tracking-widest2 text-gold-400">
              The Collection
            </p>
            <h2 className="mt-5 font-serif text-4xl font-light text-sand-50 sm:text-5xl lg:text-6xl">
              Residences of Rare Distinction
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-sand-100/70">
            Each property is presented by invitation and shown strictly by
            private appointment with a member of our counsel.
          </p>
        </div>

        <div
          ref={gridRef}
          className="reveal mt-16 grid gap-8 sm:grid-cols-2 lg:gap-10"
        >
          {listings.map((listing) => (
            <article
              key={listing.id}
              className="group relative overflow-hidden bg-ink-900 hairline"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-ink-950/20" />
                <span className="absolute left-6 top-6 border border-gold-400/60 bg-ink-950/60 px-4 py-1.5 text-[10px] uppercase tracking-widest2 text-gold-300 backdrop-blur-sm">
                  {listing.tag}
                </span>
                <span className="absolute bottom-6 left-6 font-serif text-3xl text-sand-50 text-shadow-soft">
                  {listing.price}
                </span>
                <span className="absolute bottom-6 right-6 flex h-11 w-11 translate-y-2 items-center justify-center border border-gold-400/70 bg-ink-950/70 text-gold-300 opacity-0 backdrop-blur-sm transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-sand-50 transition-colors duration-300 group-hover:text-gold-300">
                      {listing.name}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-widest2 text-sand-100/60">
                      {listing.location}
                    </p>
                  </div>
                  <span className="mt-2 hidden h-px flex-1 bg-sand-50/10 sm:block" />
                </div>

                <div className="mt-6 flex items-center gap-7 border-t border-sand-50/10 pt-5 text-xs text-sand-100/70">
                  <span className="flex items-center gap-2">
                    <BedDouble size={15} className="text-gold-400/80" />
                    {listing.beds} Beds
                  </span>
                  <span className="flex items-center gap-2">
                    <Bath size={15} className="text-gold-400/80" />
                    {listing.baths} Baths
                  </span>
                  <span className="flex items-center gap-2">
                    <Maximize size={15} className="text-gold-400/80" />
                    {listing.area}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
