import { StoryChapter } from '../../data/story';
import {
  YeditepeIllustration,
  IbmIllustration,
  TeksanIllustration,
  RobotaxiIllustration,
  ThesisIllustration,
} from './UniversityPlates';
import {
  TosyaliIllustration,
  InsightIllustration,
  DigitalTurbineIllustration,
  AppSamuraiIllustration,
  AiConsultantIllustration,
} from './CareerPlates';

interface Props {
  chapter: StoryChapter;
}

export function ChapterIllustration({ chapter }: Props) {
  const renderScene = () => {
    switch (chapter.illustrationKey) {
      case 'yeditepe':
        return <YeditepeIllustration />;
      case 'ibm':
        return <IbmIllustration />;
      case 'teksan':
        return <TeksanIllustration />;
      case 'robotaxi':
        return <RobotaxiIllustration />;
      case 'thesis':
        return <ThesisIllustration />;
      case 'tosyali':
        return <TosyaliIllustration />;
      case 'insight':
        return <InsightIllustration />;
      case 'digital-turbine':
        return <DigitalTurbineIllustration />;
      case 'appsamurai':
        return <AppSamuraiIllustration />;
      case 'ai-consultant':
        return <AiConsultantIllustration />;
    }
  };

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border bg-[#0C0E13]/90 shadow-2xl backdrop-blur-sm transition-colors duration-500"
      style={{
        borderColor: chapter.accentBorder,
        boxShadow: `0 24px 64px -24px ${chapter.accentSoft}`,
      }}
    >
      {/* Editorial Plate Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: chapter.accent, boxShadow: `0 0 10px ${chapter.accent}` }}
          />
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F1EDE4]/80 uppercase">
            PLATE {chapter.plateNumber}
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#98A0B2] uppercase">
          {chapter.shortYear} · {chapter.eraLabel}
        </span>
      </div>

      {/* Subtle corner registration crosshairs */}
      <div className="relative min-h-[300px] sm:min-h-[340px]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background: `radial-gradient(circle at 75% 20%, ${chapter.accentSoft}, transparent 62%)`,
          }}
        />
        <div className="relative z-10 h-full w-full">{renderScene()}</div>
      </div>
    </div>
  );
}
