import React, { useState } from 'react';
import { EXHIBITIONS } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface CuratedExhibitionsProps {
  onFilterExhibition: (exhibitionId: string) => void;
}

export const CuratedExhibitions: React.FC<CuratedExhibitionsProps> = ({
  onFilterExhibition,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = EXHIBITIONS[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % EXHIBITIONS.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + EXHIBITIONS.length) % EXHIBITIONS.length);
    }
  };

  const jumpToWorks = (exhibitionId: string) => {
    onFilterExhibition(exhibitionId);
    const worksEl = document.getElementById('works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="exhibitions"
      data-header-theme="dark"
      aria-label="Curated exhibitions"
      className="relative w-full h-[92vh] md:h-screen overflow-hidden bg-[#121212] text-white"
    >
      {/* Stacked Crossfade Background Layer */}
      <div className="absolute inset-0 z-0">
        {EXHIBITIONS.map((ex, idx) => (
          <div
            key={ex.id}
            className={`absolute inset-0 transition-opacity duration-800 ease-out will-change-[opacity] ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ArtworkImage
              src={ex.image}
              alt={ex.title}
              objectPosition={ex.objectPosition}
              className="w-full h-full object-cover"
              titleFallback={ex.title}
            />
          </div>
        ))}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,13,12,0.52) 0%, rgba(14,13,12,0.38) 45%, rgba(14,13,12,0.82) 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-5 md:px-[var(--content-padding)] py-20 md:py-24">
        {/* Top: Section Title + Interactive Dot Nav */}
        <div className="pt-4 md:pt-8">
          <h2 className="font-editorial-italic text-[1.75rem] md:text-[2.1rem] text-white mb-5">
            Curated Exhibitions
          </h2>

          <nav
            aria-label="Exhibition index"
            onKeyDown={handleKeyDown}
            className="flex flex-col gap-2 w-fit"
          >
            {EXHIBITIONS.map((ex, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-flex items-center gap-2.5 text-left transition-opacity duration-200 cursor-pointer w-fit ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                  }`}
                >
                  <svg
                    width="8"
                    height="8"
                    viewBox="0 0 8 8"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle
                      cx="4"
                      cy="4"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="1"
                      fill={isActive ? 'currentColor' : 'transparent'}
                    />
                  </svg>
                  <span className="font-editorial text-[1.05rem] md:text-[1.15rem] tracking-[0.01em] text-white">
                    {ex.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom: Active Exhibition Details & Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/25 pt-6">
          <div className="max-w-2xl">
            <p className="font-archival text-[11px] uppercase tracking-[0.14em] text-white/80 mb-2">
              {current.subtitle} · {current.dates}
            </p>
            <h3 className="font-editorial text-[2rem] md:text-[2.6rem] leading-[1.08] text-white mb-2">
              {current.title}
            </h3>
            <p className="font-archival text-[12px] text-white/85 mb-2">
              {current.artists}
            </p>
            <p className="font-archival text-[13px] leading-[1.6] text-white/90 max-w-xl">
              {current.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => jumpToWorks(current.id)}
            className="self-start md:self-end font-archival text-[11px] uppercase tracking-[0.12em] px-5 py-3 bg-[#f6f6f4] text-[#121212] hover:bg-[#d0c1bd] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Exhibition Works
          </button>
        </div>
      </div>
    </section>
  );
};
