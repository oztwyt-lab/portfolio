import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/story';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <footer
      id="contact"
      className="bg-blueprint relative border-t border-white/10 px-5 pt-24 pb-12 sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-white/12 bg-[#0D1017]/90 p-8 sm:p-12">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
            Chapter 11 · Next
          </span>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#F1EDE4] sm:text-5xl">
            Let&apos;s write the{' '}
            <span className="font-serif-accent font-normal italic text-[#7DD3FC]">
              next chapter
            </span>{' '}
            together.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A3ABBC] sm:text-base">
            Whether you need an AI consultant exploring real agent workflows, a product data analyst who thrives in ambiguity, or someone to turn complex systems into clear decisions — reach out anytime.
          </p>

          {/* Direct Contact Cards */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {/* Email */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#38BDF8]/40">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3 text-left"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#7DD3FC]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#98A0B2]">
                    Email
                  </span>
                  <span className="block truncate text-sm font-medium text-[#F1EDE4]">
                    {PROFILE.email}
                  </span>
                </span>
              </a>
              <button
                type="button"
                aria-label="Copy email address"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="cursor-pointer rounded-lg border border-white/10 p-2 text-[#98A0B2] transition hover:bg-white/10 hover:text-white"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#22C55E]/40">
              <a
                href={PROFILE.phoneHref}
                className="flex min-w-0 items-center gap-3 text-left"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22C55E]/15 text-[#4ADE80]">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#98A0B2]">
                    Phone
                  </span>
                  <span className="block truncate text-sm font-medium text-[#F1EDE4]">
                    {PROFILE.phone}
                  </span>
                </span>
              </a>
              <button
                type="button"
                aria-label="Copy phone number"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="cursor-pointer rounded-lg border border-white/10 p-2 text-[#98A0B2] transition hover:bg-white/10 hover:text-white"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#A855F7]/40 sm:col-span-2 lg:col-span-1"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/15 text-[#D8B4FE]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#98A0B2]">
                    LinkedIn
                  </span>
                  <span className="block whitespace-nowrap text-[13px] font-medium text-[#F1EDE4] xl:text-sm">
                    {PROFILE.linkedinDisplay}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#98A0B2]" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono-tech text-[11px] text-[#98A0B2] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>{PROFILE.location}</span>
          </div>
          <div>© {new Date().getFullYear()} {PROFILE.name} — Illustrated Background &amp; CV</div>
        </div>
      </div>
    </footer>
  );
}
