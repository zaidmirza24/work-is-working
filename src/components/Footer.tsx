import { Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-sand-50/10 bg-ink-950 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-gold-400/70 font-serif text-lg text-gold-400">
            A
          </span>
          <span className="font-serif text-xl tracking-wide text-sand-50">
            Ashcombe <span className="text-gold-400">&amp; Co.</span>
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {['Collections', 'Lifestyle', 'Counsel', 'Contact'].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-[11px] uppercase tracking-widest2 text-sand-100/60 transition-colors duration-300 hover:text-gold-400"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          {[Instagram, Linkedin, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#top"
              aria-label="Social link"
              className="flex h-10 w-10 items-center justify-center border border-sand-50/15 text-sand-100/60 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-[11px] font-light tracking-wide text-sand-100/40">
          &copy; {new Date().getFullYear()} Ashcombe &amp; Co. Private Real
          Estate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
