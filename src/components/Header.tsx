import React, { useState } from 'react';
import { X, Menu } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  hiddenForFooter: boolean;
  savedCount: number;
  onOpenInquiry: () => void;
}

const NAV_ITEMS = [
  { label: 'Works', href: '#works' },
  { label: 'Mediums', href: '#mediums' },
  { label: 'Exhibitions', href: '#exhibitions' },
  { label: 'Archive', href: '#archive' },
  { label: 'Visit', href: '#visit' },
];

export const Header: React.FC<HeaderProps> = ({
  theme,
  hiddenForFooter,
  savedCount,
  onOpenInquiry,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkSurface = theme === 'dark';
  const textColor = isDarkSurface ? 'text-white' : 'text-[#121212]';
  const borderColor = isDarkSurface ? 'border-white/30' : 'border-[#121212]/20';
  const buttonStyle = isDarkSurface
    ? 'border-white/80 text-white hover:bg-white hover:text-[#121212]'
    : 'border-[#121212] text-[#121212] hover:bg-[#d0c1bd]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ease-out ${
          hiddenForFooter ? 'opacity-0 pointer-events-none -translate-y-2' : 'opacity-100'
        } ${textColor}`}
        style={{
          backgroundColor: 'transparent',
        }}
      >
        <div
          className={`w-full px-5 md:px-[var(--content-padding)] py-4 md:py-5 flex items-center justify-between gap-8 border-b ${borderColor} transition-colors duration-300`}
          style={{
            backdropFilter: isDarkSurface ? 'none' : 'blur(6px)',
            backgroundColor: isDarkSurface ? 'rgba(0,0,0,0.06)' : 'rgba(249,248,242,0.82)',
          }}
        >
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-editorial text-2xl md:text-[1.75rem] leading-none tracking-[-0.01em] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
          >
            Vesavar
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-archival text-[12px] uppercase tracking-[0.1em] whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-current after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className={`font-archival text-[11px] uppercase tracking-[0.12em] px-4 py-2 border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${buttonStyle}`}
            >
              {savedCount > 0 ? `Inquire (${savedCount})` : 'Inquire'}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden p-2 -mr-2 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — matches Object & Archive color-scheme-2 (#988985) slide drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#988985] text-[#f6f6f4] flex flex-col justify-between p-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between border-b border-[#f6f6f4]/25 pb-4">
            <span className="font-editorial text-2xl">Vesavar</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-4xl hover:italic transition-all flex items-baseline gap-4"
              >
                <span className="font-archival text-xs opacity-60">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#f6f6f4]/25 pt-5 flex flex-col gap-4">
            <p className="font-archival text-xs leading-relaxed opacity-85">
              2422 General Thimayya Rd, East Street, Camp, Pune 411001 · Open Daily 10:30 AM – 7:30 PM
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-3 px-4 bg-[#f6f6f4] text-[#121212] font-archival text-xs uppercase tracking-[0.12em] cursor-pointer"
            >
              {savedCount > 0 ? `Request Viewing (${savedCount})` : 'Book Private Viewing'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
