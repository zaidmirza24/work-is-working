import { useState } from 'react';
import { lifestyleImages, stats } from '../data/content';
import { useReveal, useInViewOnce } from '../hooks/useReveal';
import CountUp from './CountUp';

export default function Lifestyle() {
  const textRef = useReveal<HTMLDivElement>();
  const [statsInView, setStatsInView] = useState(false);
  const statsRef = useInViewOnce<HTMLDivElement>(() => setStatsInView(true));

  return (
    <section id="lifestyle" className="relative bg-ink-900 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div ref={textRef} className="reveal order-2 lg:order-1">
            <p className="text-[11px] uppercase tracking-widest2 text-gold-400">
              The Ashcombe Standard
            </p>
            <h2 className="mt-5 font-serif text-4xl font-light text-sand-50 sm:text-5xl">
              A Home Is the Least of It
            </h2>
            <p className="mt-8 text-base font-light leading-relaxed text-sand-100/80">
              We believe an exceptional address is only the beginning. Our
              counsel extends beyond the transaction &mdash; architects,
              estate managers, and confidential advisors stand behind every
              client relationship, long after the keys change hands.
            </p>
            <p className="mt-5 text-base font-light leading-relaxed text-sand-100/80">
              Four decades of quiet expertise, one client at a time.
            </p>

            <div className="mt-12 space-y-6">
              {[
                'Off-market access to residences never publicly listed',
                'White-glove counsel through every step of acquisition',
                'Confidential representation for estates of note',
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <span className="mt-2 h-px w-8 shrink-0 bg-gold-400" />
                  <p className="text-sm font-light text-sand-100/85">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 grid grid-cols-2 gap-4 lg:order-2 lg:gap-6">
            <div className="col-span-2 overflow-hidden">
              <img
                src={lifestyleImages[0]}
                alt="Modern estate exterior"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-105"
              />
            </div>
            <div className="overflow-hidden">
              <img
                src={lifestyleImages[1]}
                alt="Elegant interior living space"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-105"
              />
            </div>
            <div className="overflow-hidden">
              <img
                src={lifestyleImages[2]}
                alt="Dining room with city view"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div
          ref={statsRef}
          className="mt-24 grid grid-cols-2 gap-y-12 border-t border-sand-50/10 pt-14 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-4xl text-gold-300 lg:text-5xl">
                {statsInView ? (
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                ) : (
                  stat.prefix + '0' + stat.suffix
                )}
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-widest2 text-sand-100/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
