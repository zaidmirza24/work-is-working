import { useEffect, useState } from 'react';

export default function Preloader() {
  const [phase, setPhase] = useState<'brand' | 'fade' | 'done'>('brand');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('fade'), 1400);
    const t2 = setTimeout(() => setPhase('done'), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ink-950 transition-opacity duration-[800ms] ease-luxe ${
        phase === 'fade' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <p className="animate-fade-up font-serif text-4xl tracking-wide text-gold-400 sm:text-5xl">
          A
        </p>
        <div className="mx-auto mt-6 h-px w-24 overflow-hidden bg-sand-50/10">
          <div
            className="h-full w-full origin-left bg-gold-400"
            style={{
              animation: 'line-grow 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both',
            }}
          />
        </div>
        <p
          className="animate-fade-up delay-1 mt-6 text-[10px] uppercase tracking-widest2 text-sand-100/60"
        >
          Ashcombe &amp; Co.
        </p>
      </div>
    </div>
  );
}
