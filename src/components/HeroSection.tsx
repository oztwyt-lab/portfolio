import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Layers, MapPin, Presentation } from 'lucide-react';
import { PROFILE, STORY_CHAPTERS } from '../data/story';

interface Props {
  onStartStory: () => void;
  onOpenDeck: () => void;
  onJumpToChapter: (chapterId: string) => void;
}

export function HeroSection({ onStartStory, onOpenDeck, onJumpToChapter }: Props) {
  return (
    <section
      id="top"
      className="bg-blueprint relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pt-28 pb-12 sm:px-8 lg:px-14"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #38BDF8 0%, #A855F7 45%, transparent 72%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-[-8%] h-[360px] w-[360px] rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #F59E0B 0%, transparent 70%)',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-7 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] text-[#7DD3FC] uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
            Currently · AI Consultant
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#98A0B2]">
            <MapPin className="h-3.5 w-3.5 text-[#98A0B2]" />
            {PROFILE.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
          className="max-w-5xl text-[clamp(2.65rem,6.8vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[#F1EDE4]"
        >
          {PROFILE.headline}{' '}
          <span className="font-serif-accent box-decoration-clone bg-gradient-to-r from-[#F59E0B] via-[#E9D5FF] to-[#38BDF8] bg-clip-text pr-3 font-normal italic text-transparent">
            {PROFILE.headlineAccent}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-[#A3ABBC] sm:text-lg"
        >
          {PROFILE.tagline}
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: 'easeOut' }}
          className="mt-10 flex flex-wrap items-center gap-3.5"
        >
          <button
            type="button"
            onClick={onStartStory}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F1EDE4] px-6 py-3.5 text-sm font-semibold text-[#090A0D] transition hover:bg-white"
          >
            <Layers className="h-4 w-4" />
            Scroll the Story
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={onOpenDeck}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F1EDE4] backdrop-blur-sm transition hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10"
          >
            <Presentation className="h-4 w-4 text-[#38BDF8]" />
            Slide Deck Mode
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-3 py-3.5 font-mono-tech text-xs tracking-wider text-[#98A0B2] uppercase transition hover:text-[#F1EDE4]"
          >
            Contact →
          </a>
        </motion.div>
      </div>

      {/* Bottom Interactive Decade Map Preview Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18, ease: 'easeOut' }}
        className="relative z-10 mx-auto w-full max-w-7xl border-t border-white/10 pt-6"
      >
        <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#98A0B2] uppercase">
          <span>Interactive Illustrated CV · 10 Plates</span>
          <span>2016 → 2026</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {STORY_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onJumpToChapter(ch.id)}
              className="group flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              <span
                className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                style={{ backgroundColor: ch.accent }}
              />
              <span className="font-mono-tech text-[10px] text-[#98A0B2] group-hover:text-white">
                {ch.shortYear}
              </span>
              <span className="text-[11px] font-medium text-[#F1EDE4]/85 group-hover:text-white">
                {ch.organization.replace('Yeditepe Autonomous Vehicle Team', 'Robotaxi')
                  .replace('Senior Graduation Project', 'IJETER Paper')
                  .replace('Insight Software & Consulting', 'Insight BI')
                  .replace('Independent Practice', 'AI Consultant')
                  .replace('Yeditepe University', 'Yeditepe EEE')}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
