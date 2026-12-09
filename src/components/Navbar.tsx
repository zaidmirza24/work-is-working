import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const links = [
  { href: '#collections', label: 'Collections' },
  { href: '#lifestyle', label: 'Lifestyle' },
  { href: '#counsel', label: 'Counsel' },
  { href: '#testimonials', label: 'Clients' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        scrolled
          ? 'border-b border-sand-50/10 bg-ink-950/90 py-4 backdrop-blur-md'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-gold-400/70 font-serif text-lg text-gold-400 transition-all duration-500 ease-luxe group-hover:bg-gold-400 group-hover:text-ink-950">
            A
          </span>
          <span className="font-serif text-xl tracking-wide text-sand-50">
            Ashcombe <span className="text-gold-400">&amp; Co.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[11px] uppercase tracking-widest2 text-sand-100/80 transition-colors duration-300 hover:text-gold-400"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-400 transition-all duration-500 ease-luxe group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="shimmer border border-gold-400/70 px-6 py-2.5 text-[11px] uppercase tracking-widest2 text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-ink-950"
          >
            Private Viewing
          </a>
        </nav>

        <button
          className="text-sand-50 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className="scroll-progress absolute bottom-0 left-0 h-px w-full bg-gold-400/70"
        style={{ transform: `scaleX(${progress})` }}
      />

      {open && (
        <nav className="border-t border-sand-50/10 bg-ink-950/95 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-xs uppercase tracking-widest2 text-sand-100/90 transition-colors hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 border border-gold-400/70 px-6 py-3 text-center text-xs uppercase tracking-widest2 text-gold-300"
            >
              Private Viewing
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
