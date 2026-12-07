import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { GALLERY_INFO } from '../data/galleryData';
import { ArtworkImage } from './ArtworkImage';

export const NewsletterBanner: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offsetY, setOffsetY] = useState(0);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setOffsetY((clamped - 0.5) * 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      data-header-theme="dark"
      aria-label="Exhibition previews newsletter"
      className="relative w-full h-[88vh] md:h-screen overflow-hidden bg-[#554b48]"
    >
      {/* Parallax Painting Backdrop */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="w-full h-[116%] -mt-[8%] will-change-transform"
          style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
        >
          <ArtworkImage
            src={GALLERY_INFO.newsletterBackdrop}
            alt="Detail of contemporary impasto painting at Vesavar Art Gallery"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: 'rgba(18, 18, 18, 0.24)' }}
        />
      </div>

      {/* Centered Sharp-Edged Off-White Card (#f6f6f4) */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-[min(92vw,560px)] bg-[#f6f6f4] text-[#121212] p-8 sm:p-12 md:p-[52px] text-center">
          <p className="font-archival text-[11px] uppercase tracking-[0.15em] text-[#524e4b] mb-3">
            Salon &amp; Preview Dispatch
          </p>

          <h2 className="font-editorial text-[1.95rem] md:text-[2.35rem] leading-[1.1] text-[#121212] mb-4">
            Receive Exhibition Previews
          </h2>

          <p className="font-archival text-[13px] leading-[1.6] text-[#524e4b] mb-8">
            Private salon invitations, new studio arrivals, and weekend workshop notices from East Street, Camp, Pune.
          </p>

          {submitted ? (
            <div className="py-4 border-t border-b border-[#121212]/20 flex flex-col items-center gap-2">
              <div className="inline-flex items-center gap-2 font-archival text-xs uppercase tracking-[0.12em] text-[#121212]">
                <Check className="w-4 h-4" />
                <span>Added to the Vesavar Preview List</span>
              </div>
              <p className="font-archival text-xs text-[#524e4b]">
                Confirmation noted for {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                }}
                className="font-archival text-[11px] uppercase tracking-[0.12em] underline underline-offset-4 mt-1 cursor-pointer"
              >
                Register another address
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex items-center border-b border-[#121212] pb-2 gap-3">
                <label htmlFor="vesavar-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="vesavar-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-transparent font-archival text-[13px] text-[#121212] placeholder:text-[#524e4b]/65 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to exhibition previews"
                  className="p-1.5 text-[#121212] hover:opacity-65 transition-opacity shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {errorMsg && (
                <p className="font-archival text-[11px] text-[#7d4438] mt-2 text-left">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
