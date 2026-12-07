import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_INFO } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

interface EditorialBannerProps {
  onOpenStory: () => void;
}

export const EditorialBanner: React.FC<EditorialBannerProps> = ({ onOpenStory }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setOffsetY((clamped - 0.5) * 44);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-header-theme="dark"
      aria-label="Heritage gallery space"
      className="relative w-full h-[78vh] md:h-[82vh] overflow-hidden bg-[#554b48] text-[#f6f6f4]"
    >
      {/* Parallax Background Media */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="w-full h-[116%] -mt-[8%] will-change-transform"
          style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
        >
          <ArtworkImage
            src={GALLERY_INFO.heritageBannerImage}
            alt="Vintage teak staircase and arched stone veranda inside Vesavar Art Gallery, Pune"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(12,11,10,0.82) 0%, rgba(12,11,10,0.34) 48%, rgba(12,11,10,0.12) 100%)',
          }}
        />
      </div>

      {/* Bottom-aligned editorial headline with 10% text-indent and inline italic CTA */}
      <div className="relative z-10 h-full flex flex-col justify-end px-5 md:px-[var(--content-padding)] pb-9 md:pb-12">
        <span className="font-archival text-[11px] uppercase tracking-[0.15em] text-white/85 mb-3 md:mb-4 block">
          East Street, Camp · Pune · 1873 Stone Bungalow
        </span>

        <h2
          className="font-editorial text-[2rem] sm:text-[2.6rem] md:text-[3.1rem] leading-[0.98] text-white max-w-5xl md:indent-[10%]"
          style={{ textWrap: 'balance' }}
        >
          High timber ceilings, sunlit verandas, and contemporary Indian voices in conversation with 150 years of Camp architecture.{' '}
          <button
            type="button"
            onClick={onOpenStory}
            className="font-editorial-italic underline underline-offset-4 decoration-1 text-[0.72em] ml-1 inline text-white hover:opacity-80 transition-opacity cursor-pointer"
          >
            Read the Gallery Story
          </button>
        </h2>
      </div>
    </section>
  );
};
