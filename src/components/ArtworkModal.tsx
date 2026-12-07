import React, { useEffect } from 'react';
import { X, Bookmark } from 'lucide-react';
import { ArtworkItem } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface ArtworkModalProps {
  artwork: ArtworkItem | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onInquireWork: (artwork: ArtworkItem) => void;
}

export const ArtworkModal: React.FC<ArtworkModalProps> = ({
  artwork,
  isSaved,
  onClose,
  onToggleSave,
  onInquireWork,
}) => {
  useEffect(() => {
    if (!artwork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Accession record for ${artwork.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#f9f8f2] text-[#121212] grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Artwork Plate */}
        <div className="bg-[#e2d9d1] p-6 md:p-10 flex items-center justify-center">
          <div className="w-full max-w-[380px] aspect-[3/4] overflow-hidden">
            <ArtworkImage
              src={artwork.image}
              alt={`${artwork.title} by ${artwork.artist}`}
              objectPosition={artwork.objectPosition}
              className="w-full h-full object-cover"
              titleFallback={artwork.title}
            />
          </div>
        </div>

        {/* Right: Museum Accession Metadata */}
        <div className="p-6 md:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[#121212]/15 pb-4">
              <div>
                <p className="font-archival text-[11px] uppercase tracking-[0.14em] text-[#524e4b]">
                  {artwork.accession} · {artwork.category}
                </p>
                <h2 className="font-editorial text-[2rem] md:text-[2.4rem] leading-[1.1] mt-1">
                  {artwork.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close artwork details"
                className="p-2 -mr-2 hover:opacity-60 transition-opacity cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Structured Accession Table */}
            <dl className="divide-y divide-[#121212]/12 font-archival text-[12px] mt-4">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#524e4b] uppercase tracking-[0.08em]">Artist</dt>
                <dd className="text-right">{artwork.artist}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#524e4b] uppercase tracking-[0.08em]">Year</dt>
                <dd className="text-right tabular-nums">{artwork.year}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#524e4b] uppercase tracking-[0.08em]">Medium</dt>
                <dd className="text-right max-w-[60%]">{artwork.medium}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#524e4b] uppercase tracking-[0.08em]">Dimensions</dt>
                <dd className="text-right tabular-nums">{artwork.dimensions}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#524e4b] uppercase tracking-[0.08em]">Exhibition</dt>
                <dd className="text-right max-w-[60%]">{artwork.exhibitionName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#524e4b] uppercase tracking-[0.08em]">Valuation</dt>
                <dd className="text-right tabular-nums">
                  {artwork.priceInr} · {artwork.availability}
                </dd>
              </div>
            </dl>

            <p className="font-archival text-[12px] leading-[1.65] text-[#524e4b] mt-5">
              {artwork.provenanceNote}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#121212]/15">
            <button
              type="button"
              onClick={() => onInquireWork(artwork)}
              className="flex-1 py-3 px-5 bg-[#121212] text-[#f9f8f2] font-archival text-[11px] uppercase tracking-[0.12em] hover:bg-[#554b48] transition-colors cursor-pointer"
            >
              Inquire About Work
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(artwork.id)}
              className="py-3 px-4 border border-[#121212] font-archival text-[11px] uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 hover:bg-[#d0c1bd] transition-colors cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
