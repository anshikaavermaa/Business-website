import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroLayeredCarousel } from './components/HeroLayeredCarousel';
import { CuratorsPicks } from './components/CuratorsPicks';
import { EditorialBanner } from './components/EditorialBanner';
import { HoverRevealMediums } from './components/HoverRevealMediums';
import { CuratedExhibitions } from './components/CuratedExhibitions';
import { ArchiveStage } from './components/ArchiveStage';
import { NewsletterBanner } from './components/NewsletterBanner';
import { FooterStickyReveal } from './components/FooterStickyReveal';
import { ArtworkModal } from './components/ArtworkModal';
import { ResourceModal } from './components/ResourceModal';
import { InquiryModal } from './components/InquiryModal';
import {
  ARCHIVE_RESOURCES,
  ARTWORKS,
  ArchiveResourceItem,
  ArtworkCategory,
  ArtworkItem,
} from './data/galleryData';

export default function App() {
  const [headerTheme, setHeaderTheme] = useState<'light' | 'dark'>('dark');
  const [hiddenForFooter, setHiddenForFooter] = useState(false);

  const [activeCategory, setActiveCategory] = useState<ArtworkCategory>('All Works');
  const [activeExhibitionId, setActiveExhibitionId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkItem | null>(null);
  const [selectedResource, setSelectedResource] = useState<ArchiveResourceItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [preselectedInquiryTitle, setPreselectedInquiryTitle] = useState<string | null>(null);

  const footerRef = useRef<HTMLElement | null>(null);

  // Adaptive header theme + sticky footer hide-on-reveal behavior matching Object & Archive
  useEffect(() => {
    const updateHeaderState = () => {
      const probeY = 44;
      const themedSections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
      let resolved: 'light' | 'dark' = 'dark';

      themedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const t = sec.getAttribute('data-header-theme');
          if (t === 'light' || t === 'dark') {
            resolved = t;
          }
        }
      });
      setHeaderTheme(resolved);

      if (footerRef.current && window.innerWidth >= 768) {
        const scrollBottom = window.scrollY + window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const footerHeight = footerRef.current.offsetHeight || 1;
        const distFromBottom = docHeight - scrollBottom;
        const revealRatio = Math.max(0, Math.min(1, 1 - distFromBottom / footerHeight));
        setHiddenForFooter(revealRatio >= 0.78);
      } else {
        setHiddenForFooter(false);
      }
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateHeaderState);
      window.removeEventListener('resize', updateHeaderState);
    };
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectArtworkById = (id: string) => {
    const found = ARTWORKS.find((a) => a.id === id);
    if (found) setSelectedArtwork(found);
  };

  const handleFilterExhibition = (exhibitionId: string) => {
    setActiveCategory('All Works');
    setActiveExhibitionId(exhibitionId);
  };

  const handleSelectCategory = (cat: ArtworkCategory) => {
    setActiveExhibitionId(null);
    setActiveCategory(cat);
  };

  return (
    <div className="relative min-h-screen bg-[#f9f8f2] text-[#121212]">
      <Header
        theme={headerTheme}
        hiddenForFooter={hiddenForFooter}
        savedCount={savedIds.length}
        onOpenInquiry={() => {
          setPreselectedInquiryTitle(null);
          setInquiryOpen(true);
        }}
      />

      {/* Main Content Layer sits above sticky-reveal footer (z-10) */}
      <main className="relative z-10 bg-[#f9f8f2]">
        <HeroLayeredCarousel onSelectArtworkId={handleSelectArtworkById} />

        <CuratorsPicks
          activeCategory={activeCategory}
          activeExhibitionId={activeExhibitionId}
          savedIds={savedIds}
          onCategoryChange={handleSelectCategory}
          onClearExhibitionFilter={() => setActiveExhibitionId(null)}
          onSelectArtwork={(work) => setSelectedArtwork(work)}
          onToggleSave={toggleSave}
          onOpenInquiry={() => {
            setPreselectedInquiryTitle(null);
            setInquiryOpen(true);
          }}
        />

        <EditorialBanner
          onOpenStory={() => setSelectedResource(ARCHIVE_RESOURCES[0])}
        />

        <HoverRevealMediums onSelectCategory={handleSelectCategory} />

        <CuratedExhibitions onFilterExhibition={handleFilterExhibition} />

        <ArchiveStage onSelectResource={(res) => setSelectedResource(res)} />

        <NewsletterBanner />
      </main>

      <FooterStickyReveal
        footerRef={footerRef}
        onFilterCategory={handleSelectCategory}
        onSelectResource={(res) => setSelectedResource(res)}
        onOpenInquiry={() => {
          setPreselectedInquiryTitle(null);
          setInquiryOpen(true);
        }}
      />

      {/* Interactive Modals */}
      <ArtworkModal
        artwork={selectedArtwork}
        isSaved={selectedArtwork ? savedIds.includes(selectedArtwork.id) : false}
        onClose={() => setSelectedArtwork(null)}
        onToggleSave={toggleSave}
        onInquireWork={(work) => {
          setSelectedArtwork(null);
          setPreselectedInquiryTitle(`${work.title} (${work.accession})`);
          setInquiryOpen(true);
        }}
      />

      <ResourceModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
        onBookViewing={() => {
          setPreselectedInquiryTitle(null);
          setInquiryOpen(true);
        }}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        savedIds={savedIds}
        preselectedArtworkTitle={preselectedInquiryTitle}
        onClose={() => setInquiryOpen(false)}
        onRemoveSaved={(id) =>
          setSavedIds((prev) => prev.filter((item) => item !== id))
        }
      />
    </div>
  );
}
