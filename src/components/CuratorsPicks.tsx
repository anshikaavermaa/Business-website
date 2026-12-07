import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';
import {
  ARTWORKS,
  ArtworkCategory,
  ArtworkItem,
  EXHIBITIONS,
} from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface CuratorsPicksProps {
  activeCategory: ArtworkCategory;
  activeExhibitionId: string | null;
  savedIds: string[];
  onCategoryChange: (cat: ArtworkCategory) => void;
  onClearExhibitionFilter: () => void;
  onSelectArtwork: (artwork: ArtworkItem) => void;
  onToggleSave: (id: string) => void;
  onOpenInquiry: () => void;
}

const CATEGORIES: ArtworkCategory[] = ['All Works', 'Paintings', 'Sculpture', 'Mixed Media'];

export const CuratorsPicks: React.FC<CuratorsPicksProps> = ({
  activeCategory,
  activeExhibitionId,
  savedIds,
  onCategoryChange,
  onClearExhibitionFilter,
  onSelectArtwork,
  onToggleSave,
  onOpenInquiry,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const filteredArtworks = ARTWORKS.filter((item) => {
    const matchCategory =
      activeCategory === 'All Works' || item.category === activeCategory;
    const matchExhibition =
      !activeExhibitionId || item.exhibitionId === activeExhibitionId;
    return matchCategory && matchExhibition;
  });

  const activeExhibition = activeExhibitionId
    ? EXHIBITIONS.find((ex) => ex.id === activeExhibitionId)
    : null;

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const step = Math.min(460, trackRef.current.clientWidth * 0.72);
    trackRef.current.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.15;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <section
      id="works"
      data-header-theme="light"
      className="bg-[#f9f8f2] text-[#121212] py-16 md:py-24"
    >
      {/* Header Row — exact Object & Archive Curator's Picks layout */}
      <div className="px-5 md:px-[var(--content-padding)] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-archival text-[11px] uppercase tracking-[0.15em] text-[#524e4b] mb-2">
            Curated Catalog · Camp, Pune
          </p>
          <h2 className="font-editorial text-[2rem] md:text-[2.6rem] leading-[1.1] text-[#121212] mb-3">
            Curator’s Selections
          </h2>
          <p className="font-archival text-[13px] leading-[1.6] text-[#524e4b]">
            Paintings, sculptures, and mixed-media panels currently on view inside the 1873 heritage bungalow, selected by Kavita Bhandari and Pranali Harpude.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="font-archival text-[11px] uppercase tracking-[0.12em] px-5 py-2.5 bg-[#d0c1bd] text-[#121212] border border-[#121212] hover:bg-[#121212] hover:text-[#f9f8f2] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Viewing List
          </button>
        </div>
      </div>

      {/* Filter Bar + Scroll Controls */}
      <div className="px-5 md:px-[var(--content-padding)] pb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#121212]/10 mx-5 md:mx-[var(--content-padding)] px-0">
        <div className="flex flex-wrap items-center gap-1 bg-[#e2d9d1]/60 p-1">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`font-archival text-[11px] uppercase tracking-[0.1em] px-3.5 py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#121212] text-[#f9f8f2]'
                    : 'text-[#121212]/75 hover:text-[#121212]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {activeExhibition && (
            <div className="flex items-center gap-3 font-archival text-[11px] text-[#121212]">
              <span>Exhibition: {activeExhibition.title}</span>
              <button
                type="button"
                onClick={onClearExhibitionFilter}
                className="underline underline-offset-4 hover:opacity-70 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll works left"
              className="w-10 h-10 flex items-center justify-center border border-[#121212]/30 hover:border-[#121212] hover:bg-[#e2d9d1]/50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll works right"
              className="w-10 h-10 flex items-center justify-center border border-[#121212]/30 hover:border-[#121212] hover:bg-[#e2d9d1]/50 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Drag Carousel */}
      {filteredArtworks.length === 0 ? (
        <div className="px-5 md:px-[var(--content-padding)] py-16 text-center">
          <p className="font-editorial italic text-2xl text-[#121212] mb-3">
            No works match this filter combination.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All Works');
              onClearExhibitionFilter();
            }}
            className="font-archival text-xs uppercase tracking-[0.12em] underline underline-offset-4 cursor-pointer"
          >
            Reset Catalog Filters
          </button>
        </div>
      ) : (
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`pt-8 flex gap-5 md:gap-8 px-5 md:px-[var(--content-padding)] overflow-x-auto no-scrollbar snap-x snap-mandatory select-none ${
            isDragging ? 'cursor-grabbing' : 'md:cursor-grab'
          }`}
        >
          {filteredArtworks.map((work) => {
            const isSaved = savedIds.includes(work.id);
            return (
              <article
                key={work.id}
                className="snap-start shrink-0 w-[76vw] sm:w-[46vw] md:w-[32vw] lg:w-[27vw] max-w-[400px] flex flex-col group"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    if (!dragState.current.moved) {
                      onSelectArtwork(work);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArtwork(work);
                    }
                  }}
                  className="relative w-full aspect-[3/4] bg-[#e2d9d1] overflow-hidden cursor-pointer"
                >
                  <ArtworkImage
                    src={work.image}
                    alt={`${work.title} by ${work.artist}`}
                    objectPosition={work.objectPosition}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    titleFallback={work.title}
                  />
                </div>

                {/* Unboxed Archival Metadata — zero pills */}
                <div className="pt-3.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-archival text-[11px] uppercase tracking-[0.1em] text-[#524e4b] flex items-center gap-1.5 flex-wrap">
                      <span>{work.accession}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.availability}</span>
                    </div>

                    <h3 className="mt-1">
                      <button
                        type="button"
                        onClick={() => onSelectArtwork(work)}
                        className="font-editorial text-[1.45rem] leading-[1.15] text-[#121212] text-left group-hover:italic transition-all cursor-pointer"
                      >
                        {work.title}
                      </button>
                    </h3>

                    <p className="font-archival text-[12px] text-[#524e4b] mt-1">
                      {work.artist} · {work.dimensions}
                    </p>
                    <p className="font-archival text-[12px] text-[#121212] mt-1.5 tabular-nums">
                      {work.priceInr}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSave(work.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${work.title} from viewing list`
                        : `Save ${work.title} to viewing list`
                    }
                    title={isSaved ? 'Saved to viewing list' : 'Save for viewing'}
                    className={`p-2 border transition-colors shrink-0 cursor-pointer ${
                      isSaved
                        ? 'bg-[#121212] text-[#f9f8f2] border-[#121212]'
                        : 'border-[#121212]/20 text-[#121212] hover:border-[#121212]'
                    }`}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
