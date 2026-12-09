import { useScrollY } from '../hooks/useScrollProgress';

export default function Spotlight() {
  const y = useScrollY();

  return (
    <section
      aria-label="Philosophy"
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 -bottom-32 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/28054849/pexels-photo-28054849.jpeg?auto=compress&cs=tinysrgb&w=1800')",
          transform: `translateY(${Math.min(y * 0.12, 140)}px)`,
        }}
      />
      <div className="absolute inset-0 bg-ink-950/65" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
        <span className="mx-auto block h-px w-16 bg-gold-400/70" />
        <p className="mt-10 font-serif text-3xl font-light italic leading-relaxed text-sand-50 text-shadow-soft sm:text-4xl lg:text-5xl">
          &ldquo;We do not sell houses. We curate the stages upon which
          lives of consequence are lived.&rdquo;
        </p>
        <p className="mt-10 text-[11px] uppercase tracking-widest2 text-gold-300">
          Edward Ashcombe &mdash; Founder
        </p>
      </div>
    </section>
  );
}
