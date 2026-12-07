import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ArchiveResourceItem } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface ResourceModalProps {
  resource: ArchiveResourceItem | null;
  onClose: () => void;
  onBookViewing: () => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({
  resource,
  onClose,
  onBookViewing,
}) => {
  useEffect(() => {
    if (!resource) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resource, onClose]);

  if (!resource) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={resource.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#f9f8f2] text-[#121212] grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 bg-[#e2d9d1] min-h-[260px]">
          <ArtworkImage
            src={resource.image}
            alt={resource.title}
            className="w-full h-full object-cover"
            titleFallback={resource.label}
          />
        </div>

        <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[#121212]/15 pb-4">
              <div>
                <p className="font-archival text-[11px] uppercase tracking-[0.14em] text-[#524e4b]">
                  {resource.eyebrow}
                </p>
                <h2 className="font-editorial text-[1.9rem] md:text-[2.25rem] leading-[1.1] mt-1">
                  {resource.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close monograph"
                className="p-2 -mr-2 hover:opacity-60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-4 font-archival text-[12.5px] leading-[1.7] text-[#121212]/90">
              {resource.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-6 divide-y divide-[#121212]/12 font-archival text-[12px] border-t border-b border-[#121212]/12">
              {resource.details.map((row) => (
                <div key={row.label} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#524e4b] uppercase tracking-[0.08em]">
                    {row.label}
                  </dt>
                  <dd className="text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookViewing();
              }}
              className="py-3 px-5 bg-[#d0c1bd] border border-[#121212] text-[#121212] font-archival text-[11px] uppercase tracking-[0.12em] hover:bg-[#121212] hover:text-[#f9f8f2] transition-colors cursor-pointer"
            >
              Schedule a Gallery Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
