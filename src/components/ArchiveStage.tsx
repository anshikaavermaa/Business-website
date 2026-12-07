import React, { useState } from 'react';
import { ARCHIVE_RESOURCES, ArchiveResourceItem } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface ArchiveStageProps {
  onSelectResource: (item: ArchiveResourceItem) => void;
}

export const ArchiveStage: React.FC<ArchiveStageProps> = ({ onSelectResource }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="archive"
      data-header-theme="light"
      className="relative bg-[#f9f8f2] text-[#121212] py-20 md:py-44 px-5 md:px-[var(--content-padding)] overflow-hidden"
    >
      <div className="flex flex-col items-center text-center">
        <p className="font-archival text-[11px] uppercase tracking-[0.15em] text-[#524e4b] mb-8 md:mb-10 relative z-20">
          Explore the Gallery
        </p>

        {/* Centered Interactive Stage */}
        <div
          className="relative w-full flex justify-center items-center py-6 md:py-10"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Centered Floating Portrait Image Behind Links */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[210px] h-[270px] md:w-[390px] md:h-[500px] z-10"
          >
            {ARCHIVE_RESOURCES.map((item, idx) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-350 ease-out will-change-[opacity] ${
                  hoveredIndex === idx ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <ArtworkImage
                  src={item.image}
                  alt={item.label}
                  className="w-full h-full object-cover"
                  titleFallback={item.label}
                />
              </div>
            ))}
          </div>

          {/* Stacked Large Editorial Links */}
          <ul className="list-none p-0 m-0 flex flex-col items-center gap-1 md:gap-2 relative">
            {ARCHIVE_RESOURCES.map((item, idx) => {
              const isHovered = hoveredIndex === idx;
              return (
                <li key={item.id} className="leading-none">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                    onClick={() => onSelectResource(item)}
                    className={`relative px-2 py-1 text-[2.45rem] sm:text-[3.4rem] md:text-[4.6rem] lg:text-[5rem] leading-[1.06] transition-all duration-300 cursor-pointer ${
                      isHovered
                        ? 'font-editorial-italic z-20 text-[#121212] bg-[#f9f8f2]/75 md:bg-transparent'
                        : hoveredIndex !== null
                          ? 'font-editorial z-0 opacity-35'
                          : 'font-editorial z-0 opacity-100'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mt-8 relative z-20">
          Select any chapter to open the gallery monograph
        </p>
      </div>
    </section>
  );
};
