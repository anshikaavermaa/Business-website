import React, { useEffect, useState } from 'react';
import { X, Check, Trash2 } from 'lucide-react';
import { ARTWORKS, GALLERY_INFO } from '../data/galleryData';

interface InquiryModalProps {
  isOpen: boolean;
  savedIds: string[];
  preselectedArtworkTitle: string | null;
  onClose: () => void;
  onRemoveSaved: (id: string) => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  savedIds,
  preselectedArtworkTitle,
  onClose,
  onRemoveSaved,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedArtworkTitle) {
      setNotes(`I would like to inquire regarding "${preselectedArtworkTitle}".`);
      setSubmitted(false);
    }
  }, [preselectedArtworkTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedWorks = ARTWORKS.filter((w) => savedIds.includes(w.id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Private viewing and acquisition inquiry"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#f9f8f2] text-[#121212] h-full overflow-y-auto p-6 md:p-10 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#121212]/15 pb-5">
            <div>
              <p className="font-archival text-[11px] uppercase tracking-[0.14em] text-[#524e4b]">
                Curatorial Desk · Camp, Pune
              </p>
              <h2 className="font-editorial text-[2rem] leading-[1.1] mt-1">
                Private Viewing &amp; Inquiry
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close inquiry panel"
              className="p-2 -mr-2 hover:opacity-60 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Saved Viewing Shortlist */}
          {savedWorks.length > 0 && (
            <div className="mt-6 border-b border-[#121212]/15 pb-5">
              <p className="font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mb-3">
                Selected Works ({savedWorks.length})
              </p>
              <ul className="flex flex-col gap-2.5">
                {savedWorks.map((work) => (
                  <li
                    key={work.id}
                    className="flex items-center justify-between gap-3 font-archival text-xs bg-[#e2d9d1]/50 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <span className="font-editorial text-base block leading-tight">
                        {work.title}
                      </span>
                      <span className="text-[11px] text-[#524e4b]">
                        {work.artist} · {work.priceInr}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(work.id)}
                      aria-label={`Remove ${work.title}`}
                      className="p-1.5 hover:opacity-60 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {submitted ? (
            <div className="mt-8 p-6 bg-[#e2d9d1]/60 border border-[#121212]/20 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 font-archival text-xs uppercase tracking-[0.12em]">
                <Check className="w-4 h-4" />
                <span>Inquiry Logged</span>
              </div>
              <p className="font-editorial text-2xl leading-snug">
                Thank you, {name}.
              </p>
              <p className="font-archival text-xs leading-relaxed text-[#524e4b]">
                Our curatorial desk in Camp, Pune will respond to {email} with condition notes and appointment availability. For immediate assistance, call {GALLERY_INFO.phone}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setNotes('');
                }}
                className="self-start font-archival text-[11px] uppercase tracking-[0.12em] underline underline-offset-4 mt-2 cursor-pointer"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-5">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border-b border-[#121212]/40 focus:border-[#121212] bg-transparent py-2 font-archival text-xs focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="collector@domain.com"
                  className="w-full border-b border-[#121212]/40 focus:border-[#121212] bg-transparent py-2 font-archival text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mb-1.5"
                  >
                    Phone (Optional)
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full border-b border-[#121212]/40 focus:border-[#121212] bg-transparent py-2 font-archival text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-date"
                    className="block font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mb-1.5"
                  >
                    Preferred Visit Date
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full border-b border-[#121212]/40 focus:border-[#121212] bg-transparent py-2 font-archival text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-notes"
                  className="block font-archival text-[11px] uppercase tracking-[0.12em] text-[#524e4b] mb-1.5"
                >
                  Inquiry Notes
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share artworks of interest, salon requests, or framing questions"
                  className="w-full border border-[#121212]/30 focus:border-[#121212] bg-transparent p-3 font-archival text-xs focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p className="font-archival text-[11px] text-[#7d4438]">{error}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-5 bg-[#121212] text-[#f9f8f2] font-archival text-[11px] uppercase tracking-[0.14em] hover:bg-[#554b48] transition-colors cursor-pointer"
              >
                Submit Curatorial Request
              </button>
            </form>
          )}
        </div>

        <div className="pt-6 mt-8 border-t border-[#121212]/15 font-archival text-[11px] text-[#524e4b] leading-relaxed">
          {GALLERY_INFO.addressLine1}, {GALLERY_INFO.addressLine2} · {GALLERY_INFO.hours} ·{' '}
          {GALLERY_INFO.phone}
        </div>
      </div>
    </div>
  );
};
