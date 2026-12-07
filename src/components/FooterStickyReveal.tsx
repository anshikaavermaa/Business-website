import React, { useEffect, useState } from 'react';
import {
  ARCHIVAL_PIGMENTS,
  ARCHIVE_RESOURCES,
  ArchiveResourceItem,
  ArtworkCategory,
  ArchivalPigment,
  GALLERY_INFO,
} from '../data/galleryData';

interface FooterStickyRevealProps {
  footerRef: React.RefObject<HTMLElement | null>;
  onFilterCategory: (cat: ArtworkCategory) => void;
  onSelectResource: (item: ArchiveResourceItem) => void;
  onOpenInquiry: () => void;
}

const STORAGE_KEY = 'vesavar-footer-pigment';

export const FooterStickyReveal: React.FC<FooterStickyRevealProps> = ({
  footerRef,
  onFilterCategory,
  onSelectResource,
  onOpenInquiry,
}) => {
  const [activePigment, setActivePigment] = useState<ArchivalPigment>(() => {
    try {
      const savedHex = localStorage.getItem(STORAGE_KEY);
      const found = ARCHIVAL_PIGMENTS.find((p) => p.hex === savedHex);
      if (found) return found;
    } catch {
      // Ignore storage failures
    }
    return ARCHIVAL_PIGMENTS[0];
  });
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, activePigment.hex);
    } catch {
      // Ignore storage failures
    }
  }, [activePigment]);

  const fgClass = activePigment.isLightSurface ? 'text-[#121212]' : 'text-[#f6f6f4]';
  const borderClass = activePigment.isLightSurface
    ? 'border-[#121212]/25'
    : 'border-[#f6f6f4]/25';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="visit"
      ref={footerRef}
      style={{ backgroundColor: activePigment.hex }}
      className={`md:sticky md:bottom-0 z-0 w-full min-h-[92vh] md:h-screen flex flex-col justify-between transition-colors duration-500 ease-out overflow-hidden ${fgClass}`}
    >
      {/* Row 1: Right-aligned 4-column Directory (Desktop) & Accordions (Mobile) */}
      <div className="px-5 md:px-[3vw] pt-12 md:pt-14 w-full md:w-[64%] md:ml-auto">
        <div className="hidden md:grid grid-cols-4 gap-6 items-start">
          <div>
            <h4 className="font-editorial text-[0.85rem] uppercase tracking-[0.08em] mb-4">
              Catalog
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 font-archival text-[12px]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('All Works');
                    scrollToSection('works');
                  }}
                  className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                >
                  All Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Paintings');
                    scrollToSection('works');
                  }}
                  className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                >
                  Paintings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Sculpture');
                    scrollToSection('works');
                  }}
                  className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                >
                  Sculpture
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Mixed Media');
                    scrollToSection('works');
                  }}
                  className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                >
                  Mixed Media
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-editorial text-[0.85rem] uppercase tracking-[0.08em] mb-4">
              Gallery
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 font-archival text-[12px]">
              {ARCHIVE_RESOURCES.slice(0, 4).map((res) => (
                <li key={res.id}>
                  <button
                    type="button"
                    onClick={() => onSelectResource(res)}
                    className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                  >
                    {res.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-editorial text-[0.85rem] uppercase tracking-[0.08em] mb-4">
              Programs
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 font-archival text-[12px]">
              <li>
                <a
                  href="#exhibitions"
                  className="hover:opacity-60 transition-opacity"
                >
                  Current Exhibitions
                </a>
              </li>
              <li>
                <a
                  href="#mediums"
                  className="hover:opacity-60 transition-opacity"
                >
                  Mediums &amp; Practice
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                >
                  Private Viewing
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-editorial text-[0.85rem] uppercase tracking-[0.08em] mb-4">
              Connect
            </h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-2.5 font-archival text-[12px]">
              <li>
                <a
                  href={`tel:${GALLERY_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:opacity-60 transition-opacity"
                >
                  {GALLERY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={GALLERY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-60 transition-opacity"
                >
                  Instagram ({GALLERY_INFO.instagramHandle})
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="hover:opacity-60 transition-opacity text-left cursor-pointer"
                >
                  Curatorial Desk
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Accordions */}
        <div className="md:hidden flex flex-col">
          <details className={`border-t ${borderClass} py-3`}>
            <summary className="flex items-center justify-between font-editorial uppercase tracking-[0.08em] text-sm cursor-pointer list-none">
              <span>Catalog</span>
              <span className="font-archival">+</span>
            </summary>
            <ul className="pt-3 pb-1 flex flex-col gap-2 font-archival text-xs">
              {(['All Works', 'Paintings', 'Sculpture', 'Mixed Media'] as ArtworkCategory[]).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => {
                        onFilterCategory(cat);
                        scrollToSection('works');
                      }}
                      className="cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </details>

          <details className={`border-t ${borderClass} py-3`}>
            <summary className="flex items-center justify-between font-editorial uppercase tracking-[0.08em] text-sm cursor-pointer list-none">
              <span>The Gallery</span>
              <span className="font-archival">+</span>
            </summary>
            <ul className="pt-3 pb-1 flex flex-col gap-2 font-archival text-xs">
              {ARCHIVE_RESOURCES.map((res) => (
                <li key={res.id}>
                  <button
                    type="button"
                    onClick={() => onSelectResource(res)}
                    className="cursor-pointer"
                  >
                    {res.label}
                  </button>
                </li>
              ))}
            </ul>
          </details>

          <details className={`border-t border-b ${borderClass} py-3`}>
            <summary className="flex items-center justify-between font-editorial uppercase tracking-[0.08em] text-sm cursor-pointer list-none">
              <span>Visit &amp; Connect</span>
              <span className="font-archival">+</span>
            </summary>
            <div className="pt-3 pb-1 flex flex-col gap-2 font-archival text-xs">
              <a href={`tel:${GALLERY_INFO.phone.replace(/\s+/g, '')}`}>
                {GALLERY_INFO.phone}
              </a>
              <a
                href={GALLERY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {GALLERY_INFO.instagramHandle}
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="text-left underline underline-offset-4 cursor-pointer"
              >
                Book Private Viewing
              </button>
            </div>
          </details>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1 min-h-[24px]" />

      {/* Row 2: Gallery Details / Back to Top / Interactive Archival Pigment Picker */}
      <div className="px-5 md:px-[var(--content-padding)] pb-6 md:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-sm flex flex-col gap-3">
          <p className="font-archival text-[12px] leading-[1.5]">
            {GALLERY_INFO.addressLine1}
            <br />
            {GALLERY_INFO.addressLine2}
          </p>
          <p className="font-archival text-[11px] opacity-85">
            {GALLERY_INFO.hours} · {GALLERY_INFO.phone}
          </p>
          <p className="font-archival text-[10px] tracking-[0.04em] opacity-70">
            © {new Date().getFullYear()} {GALLERY_INFO.name}. Founded by {GALLERY_INFO.founders}.
          </p>
        </div>

        <div className="md:self-end">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-archival text-[11px] uppercase tracking-[0.1em] hover:opacity-60 transition-opacity cursor-pointer"
          >
            Back to Top
          </button>
        </div>

        {/* Interactive Wall Pigment Picker (Object & Archive Signature Interaction) */}
        <div className="relative flex flex-col items-start md:items-end gap-2">
          {pickerOpen && (
            <div
              className={`p-3 border ${borderClass} flex flex-wrap gap-2 bg-black/10 backdrop-blur-sm`}
              role="group"
              aria-label="Select gallery wall pigment"
            >
              {ARCHIVAL_PIGMENTS.map((pigment) => {
                const selected = pigment.hex === activePigment.hex;
                return (
                  <button
                    key={pigment.hex}
                    type="button"
                    onClick={() => setActivePigment(pigment)}
                    title={`${pigment.name} (${pigment.hex})`}
                    aria-label={`Select ${pigment.name}`}
                    className={`w-6 h-6 border transition-transform cursor-pointer ${
                      selected
                        ? 'scale-110 border-current ring-1 ring-current'
                        : 'border-black/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: pigment.hex }}
                  />
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-3">
            <div className="text-left md:text-right">
              <div className="font-archival text-[11px] uppercase tracking-[0.08em]">
                {activePigment.name} · {activePigment.hex}
              </div>
              <div className="font-archival text-[10px] opacity-75">
                {activePigment.note}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              aria-expanded={pickerOpen}
              aria-label="Toggle gallery wall pigment selector"
              className={`w-6 h-6 border ${borderClass} shrink-0 cursor-pointer transition-transform hover:scale-105`}
              style={{
                background:
                  'conic-gradient(#988985, #e2d9d1, #d1c99b, #7d4438, #554b48, #988985)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Row 3: Monumental Full-Width Editorial Wordmark */}
      <div className="w-full px-3 md:px-6 pb-2 md:pb-3 select-none overflow-hidden">
        <div className="font-editorial-italic text-[21vw] sm:text-[19vw] md:text-[16.5vw] leading-[0.82] tracking-[-0.03em] text-center whitespace-nowrap">
          Vesavar
        </div>
      </div>
    </footer>
  );
};
