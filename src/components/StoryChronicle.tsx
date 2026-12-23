import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileText,
  Layers,
  Presentation,
} from 'lucide-react';
import { STORY_CHAPTERS, StoryChapter } from '../data/story';
import { ChapterIllustration } from './illustrations/ChapterIllustration';

interface Props {
  viewMode: 'scroll' | 'deck';
  onViewModeChange: (mode: 'scroll' | 'deck') => void;
  activeChapterId: string;
  onActiveChapterChange: (id: string) => void;
  onJumpToChapter: (id: string) => void;
}

function renderTitleWithItalic(title: string, italicWord?: string, accent?: string) {
  if (!italicWord || !title.includes(italicWord)) return title;
  const idx = title.indexOf(italicWord);
  const before = title.slice(0, idx);
  const after = title.slice(idx + italicWord.length);
  return (
    <>
      {before}
      <span
        className="font-serif-accent font-normal italic"
        style={{ color: accent }}
      >
        {italicWord}
      </span>
      {after}
    </>
  );
}

function ChapterCopy({ chapter, compact = false }: { chapter: StoryChapter; compact?: boolean }) {
  return (
    <div className="flex flex-col justify-center">
      {/* Meta Tag */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase"
          style={{
            borderColor: chapter.accentBorder,
            backgroundColor: chapter.accentSoft,
            color: chapter.accent,
          }}
        >
          {chapter.badgeLabel}
        </span>
        {chapter.isSubMilestone && (
          <span className="font-mono-tech text-[10px] text-[#98A0B2]">
            {chapter.parentSpan}
          </span>
        )}
      </div>

      {/* Period & Location */}
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#98A0B2]">
        <span className="text-[#F1EDE4]">{chapter.period}</span>
        <span>·</span>
        <span>{chapter.location}</span>
      </div>

      {/* Headline */}
      <h3
        className={`mt-3 font-bold tracking-[-0.025em] text-[#F1EDE4] ${
          compact ? 'text-2xl sm:text-3xl lg:text-[2.15rem]' : 'text-3xl sm:text-4xl'
        } leading-[1.08]`}
      >
        {renderTitleWithItalic(chapter.title, chapter.italicWord, chapter.accent)}
      </h3>

      {/* Role & Organization */}
      <p className="mt-2.5 text-sm font-medium text-[#D5DAE4] sm:text-base">
        {chapter.role}{' '}
        <span className="text-[#98A0B2]">@</span>{' '}
        <span style={{ color: chapter.accent }}>{chapter.organization}</span>
      </p>

      {/* Summary */}
      <p className="mt-4 text-sm leading-relaxed text-[#A3ABBC] sm:text-[15.5px]">
        {chapter.summary}
      </p>

      {/* Metrics Strip */}
      {chapter.metrics && chapter.metrics.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {chapter.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5"
            >
              <div
                className="text-lg font-bold tracking-tight sm:text-xl"
                style={{ color: chapter.accent }}
              >
                {m.value}
              </div>
              <div className="font-mono-tech text-[10px] tracking-wider text-[#98A0B2] uppercase">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Highlights */}
      <ul className="mt-5 space-y-2.5">
        {chapter.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D0D6E2]">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: chapter.accent }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* External Links (e.g. IJETER PDF & DOI) */}
      {chapter.links && chapter.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {chapter.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono-tech text-xs font-medium transition hover:bg-white/10"
              style={{
                borderColor: chapter.accentBorder,
                color: chapter.accent,
                backgroundColor: chapter.accentSoft,
              }}
            >
              {link.kind === 'pdf' ? (
                <FileText className="h-3.5 w-3.5" />
              ) : (
                <BookOpen className="h-3.5 w-3.5" />
              )}
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {chapter.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/10 bg-white/[0.025] px-2.5 py-1 font-mono-tech text-[10px] text-[#98A0B2]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StoryChronicle({
  viewMode,
  onViewModeChange,
  activeChapterId,
  onActiveChapterChange,
  onJumpToChapter,
}: Props) {
  const activeIndex = Math.max(
    0,
    STORY_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const currentChapter = STORY_CHAPTERS[activeIndex];

  // Track active chapter on scroll in Scroll Story mode
  useEffect(() => {
    if (viewMode !== 'scroll') return;

    const elements = STORY_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          onActiveChapterChange(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -38% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewMode, onActiveChapterChange]);

  // Keyboard arrow navigation in Slide Deck mode
  useEffect(() => {
    if (viewMode !== 'deck') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        const next = Math.min(STORY_CHAPTERS.length - 1, activeIndex + 1);
        onActiveChapterChange(STORY_CHAPTERS[next].id);
      } else if (e.key === 'ArrowLeft') {
        const prev = Math.max(0, activeIndex - 1);
        onActiveChapterChange(STORY_CHAPTERS[prev].id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewMode, activeIndex, onActiveChapterChange]);

  return (
    <section
      id="story"
      className="relative scroll-mt-16 border-t border-white/10 px-5 py-20 sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Mode Switch */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#38BDF8] uppercase">
              Background · Illustrated Chronicle
            </span>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-[#F1EDE4] sm:text-5xl">
              Ten chapters,{' '}
              <span className="font-serif-accent font-normal italic text-[#F1EDE4]/80">
                2016 to now.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#98A0B2] sm:text-base">
              Every pivot, factory floor, competition, published paper, merger, fraud radar, and AI workflow that shaped how I think today.
            </p>
          </div>

          {/* Interactive View Toggle */}
          <div className="inline-flex shrink-0 self-start rounded-full border border-white/15 bg-white/[0.03] p-1 md:self-auto">
            <button
              type="button"
              onClick={() => onViewModeChange('scroll')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-wider transition ${
                viewMode === 'scroll'
                  ? 'bg-[#F1EDE4] text-[#090A0D] font-semibold'
                  : 'text-[#98A0B2] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Scroll Story
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('deck')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-wider transition ${
                viewMode === 'deck'
                  ? 'bg-[#F1EDE4] text-[#090A0D] font-semibold'
                  : 'text-[#98A0B2] hover:text-white'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              Slide Deck
            </button>
          </div>
        </div>

        {/* ================================================================ */}
        {/* MODE 1: VERTICAL SCROLL STORY WITH STICKY TIMELINE RAIL          */}
        {/* ================================================================ */}
        {viewMode === 'scroll' ? (
          <div className="relative flex gap-10 lg:gap-14">
            {/* Sticky Left Rail (Desktop) */}
            <aside className="hidden w-52 shrink-0 lg:block">
              <div className="sticky top-28">
                <div className="mb-4 font-mono-tech text-[10px] tracking-[0.16em] text-[#98A0B2] uppercase">
                  Chronology Rail
                </div>
                <div className="relative border-l border-white/12 pl-4">
                  <div className="space-y-2.5">
                    {STORY_CHAPTERS.map((ch) => {
                      const isActive = ch.id === activeChapterId;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onJumpToChapter(ch.id)}
                          className={`group relative flex w-full cursor-pointer items-center gap-2.5 text-left transition ${
                            ch.isSubMilestone ? 'pl-2.5' : ''
                          }`}
                        >
                          {/* Active marker on vertical line */}
                          <span
                            className={`absolute -left-[21px] h-2.5 w-2.5 rounded-full border-2 border-[#090A0D] transition-all duration-300 ${
                              isActive ? 'scale-125' : 'opacity-45 group-hover:opacity-100'
                            }`}
                            style={{
                              backgroundColor: isActive ? ch.accent : '#6B7280',
                              boxShadow: isActive ? `0 0 12px ${ch.accent}` : 'none',
                            }}
                          />
                          <div className="min-w-0">
                            <div
                              className={`font-mono-tech text-[10px] leading-tight ${
                                isActive ? 'font-semibold' : 'text-[#7B8395] group-hover:text-[#D1D5DB]'
                              }`}
                              style={isActive ? { color: ch.accent } : undefined}
                            >
                              {ch.plateNumber} · {ch.shortYear}
                            </div>
                            <div
                              className={`truncate text-xs ${
                                isActive
                                  ? 'font-medium text-[#F1EDE4]'
                                  : 'text-[#8B93A3] group-hover:text-[#F1EDE4]'
                              }`}
                            >
                              {ch.isSubMilestone ? '↳ ' : ''}
                              {ch.organization
                                .replace('Yeditepe Autonomous Vehicle Team', 'Robotaxi Team')
                                .replace('Senior Graduation Project', 'IJETER Thesis')
                                .replace('Insight Software & Consulting', 'Insight Software')
                                .replace('Independent Practice', 'AI Consultant')}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Deck Prompt */}
                <button
                  type="button"
                  onClick={() => onViewModeChange('deck')}
                  className="mt-8 inline-flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono-tech text-[10px] text-[#98A0B2] uppercase tracking-wider transition hover:border-[#38BDF8]/40 hover:text-white"
                >
                  <span>Present as Slides</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </aside>

            {/* Right Story Chapters */}
            <div className="min-w-0 flex-1 space-y-24 sm:space-y-32">
              {STORY_CHAPTERS.map((chapter, idx) => (
                <motion.article
                  key={chapter.id}
                  id={chapter.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className={`scroll-mt-28 ${
                    chapter.isSubMilestone
                      ? 'relative border-l-2 border-white/10 pl-5 sm:pl-8'
                      : ''
                  }`}
                  style={
                    chapter.isSubMilestone
                      ? { borderLeftColor: chapter.accentBorder }
                      : undefined
                  }
                >
                  <div
                    className={`grid items-center gap-8 lg:gap-10 xl:grid-cols-12 ${
                      idx % 2 === 1 ? 'xl:[&>.plate-col]:order-2' : ''
                    }`}
                  >
                    <div className="plate-col xl:col-span-6">
                      <ChapterIllustration chapter={chapter} />
                    </div>
                    <div className="xl:col-span-6">
                      <ChapterCopy chapter={chapter} />
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ) : (
          /* ================================================================ */
          /* MODE 2: INTERACTIVE HORIZONTAL CHRONOLOGICAL SLIDE DECK          */
          /* ================================================================ */
          <div className="rounded-3xl border border-white/12 bg-[#0C0E13]/80 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
            {/* Top Slide Control Bar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span
                  className="font-mono-tech text-xs font-semibold"
                  style={{ color: currentChapter.accent }}
                >
                  SLIDE {currentChapter.plateNumber} / {String(STORY_CHAPTERS.length).padStart(2, '0')}
                </span>
                <span className="font-mono-tech text-[11px] text-[#98A0B2]">
                  Use ← → keys or click any milestone below
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() =>
                    onActiveChapterChange(STORY_CHAPTERS[Math.max(0, activeIndex - 1)].id)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-tech text-xs text-[#F1EDE4] transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  disabled={activeIndex === STORY_CHAPTERS.length - 1}
                  onClick={() =>
                    onActiveChapterChange(
                      STORY_CHAPTERS[Math.min(STORY_CHAPTERS.length - 1, activeIndex + 1)].id
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#F1EDE4] px-4 py-2 font-mono-tech text-xs font-semibold text-[#090A0D] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Slide Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChapter.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.34, ease: 'easeOut' }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-6">
                  <ChapterIllustration chapter={currentChapter} />
                </div>
                <div className="lg:col-span-6">
                  <ChapterCopy chapter={currentChapter} compact />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Milestone Scrubber */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
                {STORY_CHAPTERS.map((ch) => {
                  const isActive = ch.id === currentChapter.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onActiveChapterChange(ch.id)}
                      className={`group flex cursor-pointer flex-col rounded-xl border p-2.5 text-left transition ${
                        isActive
                          ? 'bg-white/[0.08]'
                          : 'border-white/8 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                      }`}
                      style={isActive ? { borderColor: ch.accent } : undefined}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: ch.accent }}
                        />
                        <span className="font-mono-tech text-[9px] text-[#98A0B2]">
                          {ch.plateNumber}
                        </span>
                      </div>
                      <span className="mt-1.5 font-mono-tech text-[10px] font-semibold text-[#F1EDE4]">
                        {ch.shortYear}
                      </span>
                      <span className="truncate text-[10px] text-[#98A0B2] group-hover:text-[#F1EDE4]">
                        {ch.organization
                          .replace('Yeditepe Autonomous Vehicle Team', 'Robotaxi')
                          .replace('Senior Graduation Project', 'IJETER')
                          .replace('Insight Software & Consulting', 'Insight')
                          .replace('Digital Turbine', 'D. Turbine')
                          .replace('Tosyalı Machinery', 'Tosyalı')
                          .replace('Yeditepe University', 'Yeditepe')
                          .replace('Independent Practice', 'AI Now')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
