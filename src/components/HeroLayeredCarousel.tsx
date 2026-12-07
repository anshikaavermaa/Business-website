import React, { useState, useCallback } from 'react';
import { HERO_SLIDES, GALLERY_INFO } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface HeroLayeredCarouselProps {
  onSelectArtworkId: (artworkId: string) => void;
}

export const HeroLayeredCarousel: React.FC<HeroLayeredCarouselProps> = ({
  onSelectArtworkId,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorSide, setCursorSide] = useState<'prev' | 'next' | null>(null);
  const total = HERO_SLIDES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleCarouselClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-artwork-link]')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX > rect.width / 2) {
      goNext();
    } else {
      goPrev();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    setCursorSide(mouseX > rect.width / 2 ? 'next' : 'prev');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  // Concentric depth scale matching Object & Archive's hero-layered-carousel
  const getSlideStyle = (idx: number): React.CSSProperties => {
    const offset = (idx - activeIndex + total) % total;
    // Stack order: offset 0 is foreground (scale 1, z 60), others scale smoothly inward
    const scales = [1, 0.72, 0.48, 0.28, 0.14, 0.06];
    const opacities = [1, 0.92, 0.85, 0.75, 0.55, 0];
    const scale = scales[offset] ?? 0.06;
    const opacity = opacities[offset] ?? 0;
    const zIndex = total - offset + 10;

    return {
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity,
      zIndex,
      transition: 'transform 1s cubic-bezier(0.45, 0, 0.15, 1), opacity 0.8s ease',
      pointerEvents: offset === 0 ? 'auto' : 'none',
    };
  };

  return (
    <section
      id="top"
      data-header-theme="dark"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Featured exhibition works"
      className="relative w-full min-h-screen md:h-screen overflow-hidden bg-[#988985] text-[#f6f6f4] flex flex-col md:block focus:outline-none"
    >
      {/* Left 50%: Concentric Layered Scale Carousel */}
      <div
        onClick={handleCarouselClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursorSide(null)}
        className={`relative w-full h-[62svh] md:absolute md:top-0 md:left-0 md:w-1/2 md:h-full overflow-hidden z-10 select-none ${
          cursorSide === 'next'
            ? 'md:cursor-next-arrow'
            : cursorSide === 'prev'
              ? 'md:cursor-prev-arrow'
              : ''
        }`}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              style={getSlideStyle(idx)}
              className="absolute top-1/2 left-1/2 w-[62%] md:w-[64%] max-w-[min(460px,50vh)] aspect-[3/4] will-change-transform"
            >
              <div className="w-full h-full overflow-hidden shadow-none bg-[#554b48]">
                <ArtworkImage
                  src={slide.image}
                  alt={`${slide.title} by ${slide.artist}`}
                  objectPosition={slide.objectPosition}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  titleFallback={slide.title}
                />
              </div>

              {/* Clean unboxed archival slide counter + title */}
              <div
                className={`mt-2.5 flex items-baseline justify-between gap-4 transition-opacity duration-400 ${
                  isActive ? 'opacity-100 delay-300' : 'opacity-0 pointer-events-none'
                }`}
              >
                <button
                  type="button"
                  data-artwork-link="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArtworkId(slide.artworkId);
                  }}
                  className="font-archival text-[11px] uppercase tracking-[0.12em] text-white hover:opacity-70 transition-opacity text-left cursor-pointer"
                >
                  <span className="mr-2 tabular-nums">
                    {idx + 1}/{total}
                  </span>
                  <span className="underline underline-offset-4">{slide.title}</span>
                </button>
                <span className="font-archival text-[11px] text-white/75 whitespace-nowrap">
                  {slide.artist}
                </span>
              </div>
            </div>
          );
        })}

        {/* Mobile tap navigation controls */}
        <div className="md:hidden absolute bottom-3 left-5 right-5 flex items-center justify-between z-30 pointer-events-none">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous work"
            className="pointer-events-auto font-archival text-[11px] uppercase tracking-[0.12em] px-3 py-1.5 border border-white/50 bg-[#988985]/70 text-white"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next work"
            className="pointer-events-auto font-archival text-[11px] uppercase tracking-[0.12em] px-3 py-1.5 border border-white/50 bg-[#988985]/70 text-white"
          >
            Next
          </button>
        </div>
      </div>

      {/* Right 50%: Full-bleed Architectural Backdrop + Editorial Headline */}
      <div className="relative w-full h-[38svh] md:absolute md:top-0 md:right-0 md:w-1/2 md:h-full z-0 flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <ArtworkImage
            src={GALLERY_INFO.heroRightBackdrop}
            alt="Interior of Vesavar Art Gallery inside the restored 1873 heritage bungalow in Camp, Pune"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(18,18,18,0.28) 0%, rgba(18,18,18,0.45) 55%, rgba(18,18,18,0.58) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 px-6 md:px-14 max-w-xl text-center md:text-left">
          <p className="font-archival text-[11px] uppercase tracking-[0.15em] text-white/85 mb-3 md:mb-4">
            East Street · Camp, Pune · Est. 1873
          </p>
          <h1
            className="font-editorial text-[1.95rem] sm:text-[2.4rem] lg:text-[2.95rem] leading-[1.08] text-white"
            style={{ textWrap: 'balance' }}
          >
            Contemporary Indian art in a restored 1873 Pune bungalow.{' '}
            <a
              href="#works"
              className="font-editorial-italic underline underline-offset-4 decoration-1 text-[0.75em] ml-1 whitespace-nowrap hover:opacity-80 transition-opacity"
            >
              Explore Works
            </a>
          </h1>
        </div>
      </div>
    </section>
  );
};
