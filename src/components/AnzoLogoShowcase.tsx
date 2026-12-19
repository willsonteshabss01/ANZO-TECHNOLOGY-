import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BRAND_INFO, SHOWCASE_IMAGES } from '@/src/assets/brand';
import { BrandLogo } from '@/src/components/BrandLogo';
import { CORPORATE_EASE } from '@/src/components/MotionPrimitives';
import { useLanguage } from '@/src/hooks/useLanguage';

const SLIDE_DURATION_MS = 5000;

export function AnzoLogoShowcase() {
  const { t } = useLanguage();
  const slides = t.home.hero.showcaseSlides;
  const controls = t.home.hero.showcaseControls;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isPlaying || isHovered) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, slides.length]);

  const activeSlide = slides[activeIndex] ?? slides[0];
  const isIdentitySlide = activeSlide.id === 'identity';

  const slideImageSrc =
    activeSlide.id === 'tanzaniaEnv'
      ? SHOWCASE_IMAGES.tanzaniaEnv
      : activeSlide.id === 'tanzaniaTeam'
      ? SHOWCASE_IMAGES.tanzaniaTeam
      : activeSlide.id === 'techSystems'
      ? SHOWCASE_IMAGES.techSystems
      : activeSlide.id === 'aiBrain'
      ? SHOWCASE_IMAGES.aiBrain
      : null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:p-4 flex flex-col"
    >
      {/* Visual Stage */}
      <div className="relative w-full min-h-[290px] sm:min-h-[340px] lg:aspect-[4/3] lg:min-h-0 rounded-xl overflow-hidden border border-slate-200 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.45, ease: CORPORATE_EASE }}
            className="absolute inset-0"
          >
            {isIdentitySlide ? (
              /* Pure Logo Slide — Zero Text */
              <div className="w-full h-full bg-white flex items-center justify-center p-6 sm:p-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: CORPORATE_EASE }}
                  className="w-full flex items-center justify-center"
                >
                  <BrandLogo variant="showcase" className="max-w-[230px] sm:max-w-[300px] lg:max-w-[320px]" />
                </motion.div>
              </div>
            ) : (
              /* Image as Subtle Watermark Backdrop with Educational Text Directly on Top */
              <div className="relative w-full h-full bg-[#061838] flex flex-col justify-between p-4 sm:p-6 lg:p-7 gap-4 overflow-y-auto">
                {slideImageSrc && !failedImages[activeSlide.id] && (
                  <motion.img
                    src={slideImageSrc}
                    alt={activeSlide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
                    }
                    initial={{ scale: 1.04, opacity: 0.28 }}
                    animate={{ scale: 1, opacity: 0.34 }}
                    transition={{ duration: 4.8, ease: 'easeOut' }}
                    className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                  />
                )}

                {/* Watermark Wash & Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061838]/92 via-[#061838]/65 to-[#061838]/55 pointer-events-none"
                />

                {/* Top Row: Pure ANZO Logo Mark (no text label) */}
                <div className="relative z-10 flex items-start justify-between shrink-0">
                  <div className="bg-white rounded-lg p-1.5 shadow-sm border border-white/20">
                    <img
                      src={BRAND_INFO.logoPath}
                      alt={BRAND_INFO.name}
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 sm:h-8 sm:w-8 object-contain"
                    />
                  </div>
                </div>

                {/* Foreground Thought-Provoking Text Over the Watermarked Image */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08, ease: CORPORATE_EASE }}
                  className="relative z-10 max-w-lg"
                >
                  <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-sky-300">
                    {activeSlide.kicker}
                  </p>
                  <h2 className="mt-1.5 sm:mt-2 font-display text-base sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-snug [text-wrap:balance]">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {activeSlide.insight}
                  </p>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal Bar Indicators (No Counting Numbers) & Playback Controls */}
      <div className="mt-3 flex items-center justify-between gap-3 px-0.5">
        <div
          className="flex items-center gap-1.5 flex-1 max-w-[180px]"
          role="tablist"
          aria-label="Showcase slides"
        >
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={slide.alt}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? 'flex-[2] bg-[#0066FF]'
                    : 'flex-1 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? controls.pause : controls.play}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#061838] hover:border-slate-300 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={goPrev}
            aria-label={controls.previous}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#061838] hover:border-slate-300 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={controls.next}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#061838] hover:border-slate-300 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
