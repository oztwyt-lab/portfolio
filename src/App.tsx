import { useState, useCallback } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { StoryChronicle } from './components/StoryChronicle';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE, STORY_CHAPTERS } from './data/story';

export default function App() {
  const [viewMode, setViewMode] = useState<'scroll' | 'deck'>('scroll');
  const [activeChapterId, setActiveChapterId] = useState<string>(STORY_CHAPTERS[0].id);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const activeChapter =
    STORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? STORY_CHAPTERS[0];

  const scrollToStory = useCallback(() => {
    setViewMode('scroll');
    setTimeout(() => {
      document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  }, []);

  const openDeck = useCallback(() => {
    setViewMode('deck');
    setTimeout(() => {
      document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  }, []);

  const handleJumpToChapter = useCallback(
    (chapterId: string) => {
      setActiveChapterId(chapterId);
      if (viewMode === 'deck') {
        document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      setTimeout(() => {
        document.getElementById(chapterId)?.scrollIntoView({ behavior: 'smooth' });
      }, 30);
    },
    [viewMode]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090A0D] text-[#F1EDE4]">
        {/* Tactile film grain */}
        <div className="grain-overlay" aria-hidden />

        {/* Live scroll progress rail along top edge */}
        <motion.div
          aria-hidden
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left"
          style={{
            scaleX: smoothProgress,
            background: `linear-gradient(90deg, #F59E0B, #EF4444, #14B8A6, #A855F7, #22C55E, #38BDF8)`,
          }}
        />

        {/* Minimal Sticky Navigation */}
        <header className="fixed top-0 right-0 left-0 z-40 border-b border-white/8 bg-[#090A0D]/78 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-14">
            <a
              href="#top"
              className="flex items-center gap-2.5 text-sm font-bold tracking-[0.06em] text-[#F1EDE4] uppercase"
            >
              <span
                className="h-2 w-2 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: activeChapter.accent,
                  boxShadow: `0 0 10px ${activeChapter.accent}`,
                }}
              />
              {PROFILE.shortName}
            </a>

            {/* Live chapter pill on medium+ screens */}
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] tracking-wider text-[#98A0B2] uppercase md:flex">
              <span style={{ color: activeChapter.accent }}>
                CH {activeChapter.plateNumber}
              </span>
              <span>·</span>
              <span>{activeChapter.shortYear}</span>
              <span>·</span>
              <span className="whitespace-nowrap text-[#F1EDE4]/85">
                {activeChapter.organization
                  .replace('Yeditepe Autonomous Vehicle Team', 'Robotaxi Team')
                  .replace('Senior Graduation Project', 'IJETER Thesis')
                  .replace('Insight Software & Consulting', 'Insight BI')
                  .replace('Independent Practice', 'AI Consultant')
                  .replace('Yeditepe University', 'Yeditepe EEE')}
              </span>
            </div>

            <nav className="flex items-center gap-5 font-mono-tech text-[11px] tracking-wider uppercase">
              <a href="#story" className="text-[#A3ABBC] transition hover:text-[#F1EDE4]">
                Story
              </a>
              <a
                href="#capabilities"
                className="hidden text-[#A3ABBC] transition hover:text-[#F1EDE4] sm:inline"
              >
                Toolkit
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[#F1EDE4] transition hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/12"
              >
                Contact
              </a>
            </nav>
          </div>
        </header>

        <main>
          <HeroSection
            onStartStory={scrollToStory}
            onOpenDeck={openDeck}
            onJumpToChapter={handleJumpToChapter}
          />
          <StoryChronicle
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            activeChapterId={activeChapterId}
            onActiveChapterChange={setActiveChapterId}
            onJumpToChapter={handleJumpToChapter}
          />
          <CapabilitiesSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}
