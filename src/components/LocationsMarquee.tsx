import { locations } from '../data/content';

export default function LocationsMarquee() {
  const row = [...locations, ...locations];

  return (
    <section
      aria-label="Locations we serve"
      className="overflow-hidden border-y border-sand-50/10 bg-ink-950 py-8"
    >
      <div className="flex w-max marquee-track">
        {row.map((location, i) => (
          <div key={`${location}-${i}`} className="flex items-center">
            <span className="whitespace-nowrap px-10 font-serif text-2xl font-light italic text-sand-100/50 sm:text-3xl">
              {location}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-400/60" />
          </div>
        ))}
      </div>
    </section>
  );
}
