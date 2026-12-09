import { useEffect, useState } from 'react';
import { agents, testimonials } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Counsel() {
  const headerRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = (next: number) => {
    setFading(true);
    setTimeout(() => {
      setIndex((next + testimonials.length) % testimonials.length);
      setFading(false);
    }, 300);
  };

  useEffect(() => {
    const timer = setInterval(() => goTo(index + 1), 7000);
    return () => clearInterval(timer);
  }, [index]);

  const quote = testimonials[index];

  return (
    <section id="counsel" className="bg-ink-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div ref={headerRef} className="reveal text-center">
          <p className="text-[11px] uppercase tracking-widest2 text-gold-400">
            Our Counsel
          </p>
          <h2 className="mt-5 font-serif text-4xl font-light text-sand-50 sm:text-5xl lg:text-6xl">
            Advisors of Uncommon Caliber
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm font-light leading-relaxed text-sand-100/70">
            A select team, chosen as much for judgment as for knowledge of
            the world&rsquo;s finest addresses.
          </p>
        </div>

        <div
          ref={gridRef}
          className="reveal mt-16 grid gap-10 sm:grid-cols-3"
        >
          {agents.map((agent) => (
            <article key={agent.id} className="group text-center">
              <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden">
                <img
                  src={agent.image}
                  alt={agent.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-[1.2s] ease-luxe group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 border border-sand-50/10 transition-all duration-500 group-hover:inset-3 group-hover:border-gold-400/60" />
              </div>
              <h3 className="mt-6 font-serif text-2xl text-sand-50 transition-colors duration-300 group-hover:text-gold-300">
                {agent.name}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-widest2 text-sand-100/60">
                {agent.title}
              </p>
            </article>
          ))}
        </div>

        <div
          id="testimonials"
          className="reveal mt-28 border-y border-sand-50/10 py-16 text-center lg:py-20"
        >
          <p className="font-serif text-6xl leading-none text-gold-400/60">&ldquo;</p>
          <blockquote
            className={`mx-auto mt-4 min-h-[7rem] max-w-3xl font-serif text-2xl font-light italic leading-relaxed text-sand-100 transition-opacity duration-300 ease-luxe sm:min-h-[8rem] sm:text-3xl ${
              fading ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {quote.quote}
          </blockquote>
          <div
            className={`mt-8 transition-opacity duration-300 ease-luxe ${
              fading ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <p className="text-xs uppercase tracking-widest2 text-gold-300">
              {quote.name}
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-widest2 text-sand-100/50">
              {quote.context}
            </p>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              onClick={() => goTo(index - 1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center border border-sand-50/20 text-sand-100/70 transition-all duration-300 ease-luxe hover:border-gold-400 hover:text-gold-300"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1 transition-all duration-500 ease-luxe ${
                    i === index ? 'w-10 bg-gold-400' : 'w-4 bg-sand-50/25'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => goTo(index + 1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center border border-sand-50/20 text-sand-100/70 transition-all duration-300 ease-luxe hover:border-gold-400 hover:text-gold-300"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
