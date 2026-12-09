import { useState, type FormEvent } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
  'w-full border border-sand-50/20 bg-ink-900/60 px-5 py-4 text-sm font-light text-sand-50 placeholder:text-sand-100/40 outline-none transition-colors duration-300 focus:border-gold-400';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('property_inquiries').insert({
      name,
      email,
      phone: String(data.get('phone') || '').trim() || null,
      property_interest: String(data.get('property_interest') || '').trim() || null,
      message,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again in a moment.');
      return;
    }

    setStatus('success');
    form.reset();
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-900 py-28 lg:py-36">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/85 to-ink-900" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div>
          <p className="text-[11px] uppercase tracking-widest2 text-gold-400">
            Private Viewings
          </p>
          <h2 className="mt-5 font-serif text-4xl font-medium text-sand-50 sm:text-5xl lg:text-6xl">
            Begin the Conversation
          </h2>
          <p className="mt-8 max-w-md text-base font-light leading-relaxed text-sand-100/80">
            Every relationship begins quietly, with a conversation. Share a
            few details and a member of our counsel will reach you personally
            within one business day.
          </p>

          <div className="mt-12 space-y-6 text-sm font-light text-sand-100/75">
            <div>
              <p className="text-[11px] uppercase tracking-widest2 text-gold-400">Office</p>
              <p className="mt-2">9270 Wilshire Boulevard, Beverly Hills, CA 90210</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest2 text-gold-400">Enquiries</p>
              <p className="mt-2">+1 (310) 555-0180</p>
              <p className="mt-1">private@ashcombeco.com</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest2 text-gold-400">Hours</p>
              <p className="mt-2">Monday &ndash; Saturday, 9:00 AM &ndash; 7:00 PM PT</p>
            </div>
          </div>
        </div>

        <div className="hairline bg-ink-950/70 p-8 backdrop-blur-sm sm:p-10">
          {status === 'success' ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-400 text-gold-300">
                <Check size={26} />
              </span>
              <h3 className="mt-8 font-serif text-3xl text-sand-50">
                With Our Compliments
              </h3>
              <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-sand-100/75">
                Your request has been received. A member of our counsel will
                contact you personally within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <input name="name" type="text" placeholder="Full name *" className={inputClass} />
                <input name="email" type="email" placeholder="Email address *" className={inputClass} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <input name="phone" type="tel" placeholder="Phone (optional)" className={inputClass} />
                <input
                  name="property_interest"
                  type="text"
                  placeholder="Property of interest (optional)"
                  className={inputClass}
                />
              </div>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about the residence you are seeking *"
                className={`${inputClass} resize-none`}
              />
              {status === 'error' && (
                <p className="border border-error/40 bg-error/10 px-4 py-3 text-xs text-red-200">
                  {errorMsg}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="flex w-full items-center justify-center gap-3 bg-gold-400 px-10 py-4 text-[11px] uppercase tracking-widest2 text-ink-950 transition-all duration-300 hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Sending
                  </>
                ) : (
                  'Request a Private Viewing'
                )}
              </button>
              <p className="text-center text-[11px] font-light text-sand-100/40">
                All enquiries are held in the strictest confidence.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
