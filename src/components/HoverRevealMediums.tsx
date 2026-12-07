import React, { useState } from 'react';
import { MEDIUM_PILLARS, ArtworkCategory } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface HoverRevealMediumsProps {
  onSelectCategory: (cat: ArtworkCategory) => void;
}

export const HoverRevealMediums: React.FC<HoverRevealMediumsProps> = ({
  onSelectCategory,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const handleDesktopClick = (cat: ArtworkCategory) => {
    onSelectCategory(cat);
    const worksEl = document.getElementById('works');
    if (worksEl) {
      worksEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="mediums"
      data-header-theme="light"
      className="bg-[#f9f8f2] text-[#121212] py-16 md:py-28 px-5 md:px-[var(--content-padding)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-start">
        {/* Left Column: Hover/Focus List */}
        <div>
          <h2 className="font-archival text-[11px] uppercase tracking-[0.15em] text-[#524e4b] mb-8">
            Explore by Medium &amp; Practice
          </h2>

          <ul className="list-none p-0 m-0 flex flex-col">
            {MEDIUM_PILLARS.map((pillar, idx) => {
              const isActive = activeIndex === idx;
              const isMobileOpen = mobileOpenIndex === idx;

              return (
                <li key={pillar.id} className="mb-2 md:mb-3">
                  {/* Desktop trigger */}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => handleDesktopClick(pillar.category)}
                    className={`hidden md:block text-left text-[2.2rem] lg:text-[2.9rem] leading-[1.15] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'opacity-100 font-editorial-italic'
                        : 'opacity-45 font-editorial hover:opacity-100'
                    }`}
                  >
                    {pillar.title}
                  </button>

                  {/* Mobile inline tap-to-reveal accordion */}
                  <div className="md:hidden border-b border-[#121212]/15 py-3">
                    <button
                      type="button"
                      aria-expanded={isMobileOpen}
                      onClick={() =>
                        setMobileOpenIndex(isMobileOpen ? null : idx)
                      }
                      className={`w-full flex items-center justify-between text-left text-[1.9rem] leading-[1.15] cursor-pointer ${
                        isMobileOpen ? 'font-editorial-italic' : 'font-editorial opacity-70'
                      }`}
                    >
                      <span>{pillar.title}</span>
                      <span className="font-archival text-sm">
                        {isMobileOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isMobileOpen && (
                      <div className="pt-4 pb-2 flex flex-col gap-3">
                        <div className="w-full aspect-[4/5] bg-[#e2d9d1] overflow-hidden">
                          <ArtworkImage
                            src={pillar.image}
                            alt={pillar.title}
                            objectPosition={pillar.objectPosition}
                            titleFallback={pillar.title}
                          />
                        </div>
                        <p className="font-archival text-[12px] leading-[1.6] text-[#524e4b]">
                          {pillar.caption}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleDesktopClick(pillar.category)}
                          className="self-start font-archival text-[11px] uppercase tracking-[0.12em] underline underline-offset-4 cursor-pointer"
                        >
                          View {pillar.category}
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Column: Sticky Crossfade Frame (Desktop) */}
        <div className="hidden md:block">
          <div className="sticky top-[84px]">
            <div className="relative w-[76%] max-w-[420px] ml-auto">
              <div className="relative w-full aspect-[4/5] bg-[#e2d9d1] overflow-hidden">
                {MEDIUM_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.id}
                    className={`absolute inset-0 transition-opacity duration-400 ease-out ${
                      activeIndex === idx
                        ? 'opacity-100 pointer-events-auto'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <ArtworkImage
                      src={pillar.image}
                      alt={pillar.title}
                      objectPosition={pillar.objectPosition}
                      titleFallback={pillar.title}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 min-h-[72px]">
                <p className="font-archival text-[13px] leading-[1.6] text-[#121212]">
                  {MEDIUM_PILLARS[activeIndex].caption}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleDesktopClick(MEDIUM_PILLARS[activeIndex].category)
                  }
                  className="mt-2 font-archival text-[11px] uppercase tracking-[0.12em] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer"
                >
                  Filter Works by {MEDIUM_PILLARS[activeIndex].title}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
