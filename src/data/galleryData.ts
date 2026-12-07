import vesavarHeroGallery from '../assets/images/vesavar_heritage_gallery_hero_1796653291440.jpg';
import artworkOniriqueOchre from '../assets/images/artwork_onirique_ochre_1796653290758.jpg';
import artworkMonsoonIndigo from '../assets/images/artwork_monsoon_indigo_1796653291803.jpg';
import artworkTerracottaSculpture from '../assets/images/artwork_terracotta_sculpture_1796653308797.jpg';
import artworkBotanicalGold from '../assets/images/artwork_botanical_gold_1796653292852.jpg';
import vesavarStaircaseSalon from '../assets/images/vesavar_staircase_salon_1796653293577.jpg';

export type ArtworkCategory = 'All Works' | 'Paintings' | 'Sculpture' | 'Mixed Media';

export interface ArtworkItem {
  id: string;
  accession: string;
  title: string;
  artist: string;
  year: string;
  category: Exclude<ArtworkCategory, 'All Works'>;
  exhibitionId: string;
  exhibitionName: string;
  medium: string;
  dimensions: string;
  priceInr: string;
  availability: 'Available' | 'Private Collection' | 'Exhibition Hold';
  image: string;
  objectPosition?: string;
  provenanceNote: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  artist: string;
  artworkId: string;
  image: string;
  objectPosition?: string;
}

export interface MediumPillar {
  id: string;
  title: string;
  category: ArtworkCategory;
  caption: string;
  image: string;
  objectPosition?: string;
}

export interface ExhibitionShowcase {
  id: string;
  title: string;
  subtitle: string;
  dates: string;
  artists: string;
  description: string;
  image: string;
  objectPosition?: string;
  textColor: 'light' | 'dark';
}

export interface ArchiveResourceItem {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string[];
  details: { label: string; value: string }[];
  image: string;
}

export interface ArchivalPigment {
  name: string;
  hex: string;
  note: string;
  isLightSurface: boolean;
}

export const GALLERY_INFO = {
  name: 'Vesavar Art Gallery',
  shortName: 'Vesavar',
  tagline: 'Contemporary Indian art inside a restored 1873 Pune heritage bungalow.',
  addressLine1: 'MG Pune Central, 2422 General Thimayya Road',
  addressLine2: 'East Street, Camp, Pune, Maharashtra 411001',
  hours: 'Monday – Sunday · 10:30 AM – 7:30 PM',
  phone: '+91 81969 79697',
  instagramHandle: '@vesavarartgallery',
  instagramUrl: 'https://www.instagram.com/vesavarartgallery/',
  founders: 'Kavita Bhandari & Pranali Harpude',
  established: 'Restored 1873 Stone Bungalow · 1,500 sq. ft.',
  heroRightBackdrop: vesavarHeroGallery,
  heritageBannerImage: vesavarStaircaseSalon,
  newsletterBackdrop: artworkOniriqueOchre,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    title: 'Citadel of Ochre II',
    artist: 'Pranali Harpude',
    artworkId: 'vag-01',
    image: artworkOniriqueOchre,
  },
  {
    id: 'slide-2',
    title: 'Sahyadri Monsoon Study',
    artist: 'Yusuf',
    artworkId: 'vag-02',
    image: artworkMonsoonIndigo,
  },
  {
    id: 'slide-3',
    title: 'Dialogue in Terracotta',
    artist: 'Sanjay Kuar',
    artworkId: 'vag-03',
    image: artworkTerracottaSculpture,
  },
  {
    id: 'slide-4',
    title: 'Herbarium Nocturne',
    artist: 'Meenakshi Jha',
    artworkId: 'vag-04',
    image: artworkBotanicalGold,
  },
  {
    id: 'slide-5',
    title: 'East Street Veranda',
    artist: 'John Fernandes',
    artworkId: 'vag-05',
    image: vesavarStaircaseSalon,
  },
  {
    id: 'slide-6',
    title: 'Timber & Lime Study',
    artist: 'Haren Thakur',
    artworkId: 'vag-06',
    image: vesavarHeroGallery,
  },
];

export const ARTWORKS: ArtworkItem[] = [
  {
    id: 'vag-01',
    accession: 'VAG-2025.01',
    title: 'Citadel of Ochre II',
    artist: 'Pranali Harpude',
    year: '2025',
    category: 'Paintings',
    exhibitionId: 'onirique',
    exhibitionName: 'Onirique: Between the Seen and Felt',
    medium: 'Oil and textured impasto on raw linen',
    dimensions: '122 × 91 cm',
    priceInr: '₹ 1,85,000',
    availability: 'Available',
    image: artworkOniriqueOchre,
    provenanceNote:
      'Executed in Pune; exhibited at the East Street heritage bungalow salon as part of Onirique. Framed in hand-waxed Burma teak.',
  },
  {
    id: 'vag-02',
    accession: 'VAG-2025.04',
    title: 'Sahyadri Monsoon Study',
    artist: 'Yusuf',
    year: '2025',
    category: 'Paintings',
    exhibitionId: 'monsoon-horizons',
    exhibitionName: 'Monsoon Horizons',
    medium: 'Natural indigo and tempera on 350gsm cotton rag',
    dimensions: '76 × 56 cm',
    priceInr: '₹ 95,000',
    availability: 'Available',
    image: artworkMonsoonIndigo,
    provenanceNote:
      'Deckle-edge work on archival handmade paper exploring atmospheric rain bands across the Western Ghats.',
  },
  {
    id: 'vag-03',
    accession: 'VAG-2024.19',
    title: 'Dialogue in Terracotta',
    artist: 'Sanjay Kuar',
    year: '2024',
    category: 'Sculpture',
    exhibitionId: 'form-and-plinth',
    exhibitionName: 'Form & Plinth',
    medium: 'Hand-burnished terracotta and patinated bronze',
    dimensions: '64 × 28 × 22 cm',
    priceInr: '₹ 2,40,000',
    availability: 'Available',
    image: artworkTerracottaSculpture,
    provenanceNote:
      'Unique sculptural work pairing low-fired earthen clay with cast Deccan bronze. Plinth included upon request.',
  },
  {
    id: 'vag-04',
    accession: 'VAG-2025.08',
    title: 'Herbarium Nocturne',
    artist: 'Meenakshi Jha',
    year: '2025',
    category: 'Mixed Media',
    exhibitionId: 'onirique',
    exhibitionName: 'Onirique: Between the Seen and Felt',
    medium: 'Mineral pigment, ink, and weathered gold leaf on wood panel',
    dimensions: '90 × 120 cm',
    priceInr: '₹ 1,60,000',
    availability: 'Available',
    image: artworkBotanicalGold,
    provenanceNote:
      'Layered botanical palimpsest prepared on seasoned gessoed board with hand-applied 22k gold leaf highlights.',
  },
  {
    id: 'vag-05',
    accession: 'VAG-2024.11',
    title: 'East Street Veranda',
    artist: 'John Fernandes',
    year: '2024',
    category: 'Mixed Media',
    exhibitionId: 'timber-and-stone',
    exhibitionName: 'Timber & Stone: 1873',
    medium: 'Archival pigment study & oil glaze on board',
    dimensions: '84 × 112 cm',
    priceInr: '₹ 1,45,000',
    availability: 'Exhibition Hold',
    image: vesavarStaircaseSalon,
    objectPosition: 'left center',
    provenanceNote:
      'Part of the retrospective homage celebrating light, heritage stonework, and coastal-Deccan architectural memory.',
  },
  {
    id: 'vag-06',
    accession: 'VAG-2025.12',
    title: 'Timber & Lime Study',
    artist: 'Haren Thakur',
    year: '2025',
    category: 'Paintings',
    exhibitionId: 'timber-and-stone',
    exhibitionName: 'Timber & Stone: 1873',
    medium: 'Oil and mineral wash on primed Belgian linen',
    dimensions: '100 × 140 cm',
    priceInr: '₹ 2,10,000',
    availability: 'Available',
    image: vesavarHeroGallery,
    objectPosition: 'center center',
    provenanceNote:
      'Site-responsive commission inspired by the high timber-paneled ceiling and arched portals of the 1873 Camp bungalow.',
  },
];

export const MEDIUM_PILLARS: MediumPillar[] = [
  {
    id: 'oil-impasto',
    title: 'Oil & Impasto',
    category: 'Paintings',
    caption:
      'Tactile surfaces built in raw ochre, sienna, and mineral pigment—works that hold afternoon window light across linen.',
    image: artworkOniriqueOchre,
  },
  {
    id: 'works-on-paper',
    title: 'Works on Paper',
    category: 'Paintings',
    caption:
      'Intimate washes, gouache, and tempera on heavy deckle-edge cotton rag celebrating quiet monsoon atmospheres.',
    image: artworkMonsoonIndigo,
  },
  {
    id: 'bronze-terracotta',
    title: 'Bronze & Terracotta',
    category: 'Sculpture',
    caption:
      'Sculptural forms resting on honed stone plinths, bridging ancient kiln craft with crisp contemporary geometry.',
    image: artworkTerracottaSculpture,
  },
  {
    id: 'mixed-media',
    title: 'Mixed Media',
    category: 'Mixed Media',
    caption:
      'Botanical studies, weathered metal leaf, and layered gesso panels created by emerging and master Indian voices.',
    image: artworkBotanicalGold,
  },
  {
    id: 'salon-workshops',
    title: 'Salon & Workshops',
    category: 'All Works',
    caption:
      'Guided artist dialogues, curator walkthroughs, and hands-on creative sessions beneath our 1873 teak rafters.',
    image: vesavarStaircaseSalon,
  },
];

export const EXHIBITIONS: ExhibitionShowcase[] = [
  {
    id: 'onirique',
    title: 'Onirique: Between the Seen and Felt',
    subtitle: 'Featured Group Exhibition · Camp, Pune',
    dates: 'Current Season · Daily 10:30 AM – 7:30 PM',
    artists: 'Ashok Bhowmick · Yusuf · Haren Thakur · Sanjay Kuar · Pranali Harpude · Meenakshi Jha',
    description:
      'A multi-generational dialogue bringing together master draughtsmen and contemporary experimentalists inside our restored East Street halls.',
    image: artworkOniriqueOchre,
    textColor: 'light',
  },
  {
    id: 'timber-and-stone',
    title: 'Timber & Stone: 1873',
    subtitle: 'Heritage Architecture Dialogue',
    dates: 'Permanent Architectural Archive',
    artists: 'John Fernandes · Haren Thakur · Curated by Kavita Bhandari',
    description:
      'An ongoing conversation between 19th-century Pune lime plaster, hand-turned teak balustrades, and contemporary visual interventions.',
    image: vesavarStaircaseSalon,
    textColor: 'light',
  },
  {
    id: 'monsoon-horizons',
    title: 'Monsoon Horizons',
    subtitle: 'Works on Paper & Natural Indigo',
    dates: 'Monsoon Salon Archive',
    artists: 'Yusuf · Milind Limbekar · Selected Works on Cotton Rag',
    description:
      'Atmospheric studies in slate, indigo, and charcoal capturing the stillness of Deccan rain through disciplined paper-based media.',
    image: artworkMonsoonIndigo,
    textColor: 'light',
  },
  {
    id: 'form-and-plinth',
    title: 'Form & Plinth',
    subtitle: 'Contemporary Sculpture & Materiality',
    dates: 'Curatorial Spotlight',
    artists: 'Sanjay Kuar · Contemporary Studio Sculptors',
    description:
      'Burnished terracotta, cast bronze, and spatial installations anchored along the gallery’s sunlit stone corridors.',
    image: artworkTerracottaSculpture,
    textColor: 'light',
  },
];

export const ARCHIVE_RESOURCES: ArchiveResourceItem[] = [
  {
    id: 'bungalow',
    label: 'The 1873 Bungalow',
    eyebrow: 'Heritage Architecture · Est. 1873',
    title: '1,500 Sq. Ft. of Living History on East Street',
    body: [
      'Vesavar Art Gallery inhabits a meticulously restored 1873 stone bungalow in Camp, Pune. Rather than concealing its age behind sterile drywall, the restoration preserves the high wooden-paneled ceilings, tall arched teak doorways, and vintage staircase.',
      'Natural daylight enters through deep verandas, shifting the character of every painting and sculpture from morning cool to warm late-afternoon amber.',
    ],
    details: [
      { label: 'Structure', value: 'Restored 1873 Heritage Stone Bungalow' },
      { label: 'Floorplate', value: '1,500 sq. ft. across salon & veranda wings' },
      { label: 'Location', value: '2422 General Thimayya Rd, East Street, Camp, Pune' },
    ],
    image: vesavarHeroGallery,
  },
  {
    id: 'founders',
    label: 'Founders & Curators',
    eyebrow: 'Curatorial Direction',
    title: 'Kavita Bhandari & Pranali Harpude',
    body: [
      'Founded by Kavita Bhandari and artist-curator Pranali Harpude, Vesavar was conceived as an intimate bridge between Pune’s architectural heritage and contemporary Indian art.',
      'The gallery champions both established modernists and emerging studio voices—offering collectors unhurried viewing rooms and transparent curatorial provenance.',
    ],
    details: [
      { label: 'Co-Founders', value: 'Kavita Bhandari & Pranali Harpude' },
      { label: 'Mandate', value: 'Contemporary Indian & international visual art' },
      { label: 'Formats', value: 'Solo shows, thematic salons & retrospectives' },
    ],
    image: vesavarStaircaseSalon,
  },
  {
    id: 'artists',
    label: 'Artist Roster',
    eyebrow: 'Exhibiting Voices',
    title: 'Master & Emerging Contemporary Artists',
    body: [
      'Vesavar’s exhibition history spans acclaimed Indian modernists, sculptural experimentalists, and regional painters whose practices engage deeply with materiality, memory, and place.',
      'Recent programs have featured Ashok Bhowmick, Yusuf, Haren Thakur, Sanjay Kuar, Milind Limbekar, John Fernandes, Meenakshi Jha, and Pranali Harpude.',
    ],
    details: [
      { label: 'Mediums', value: 'Oil, Tempera, Mixed Media, Bronze, Terracotta' },
      { label: 'Archive', value: 'Catalogued provenance & condition records' },
      { label: 'Acquisitions', value: 'Private & institutional placement' },
    ],
    image: artworkOniriqueOchre,
  },
  {
    id: 'workshops',
    label: 'Workshops & Talks',
    eyebrow: 'Community & Dialogue',
    title: 'Artist Walkthroughs, Salons & Creative Sessions',
    body: [
      'Beyond formal exhibitions, Vesavar functions as an active cultural gathering place in Pune—hosting curator-led exhibition walkthroughs, artist talks, and tactile material workshops.',
      'Each gathering invites collectors, students, and neighbors into close conversation around works in progress and art history.',
    ],
    details: [
      { label: 'Schedule', value: 'Weekend salons & seasonal workshop series' },
      { label: 'Open Hours', value: 'Monday – Sunday, 10:30 AM – 7:30 PM' },
      { label: 'Telephone', value: '+91 81969 79697' },
    ],
    image: artworkBotanicalGold,
  },
  {
    id: 'private-viewing',
    label: 'Private Viewing',
    eyebrow: 'Collector Services',
    title: 'Unhurried Appointments & Art Advisory',
    body: [
      'Collectors, interior architects, and first-time buyers may reserve private viewing appointments at our Camp gallery to inspect works in natural light, review framing recommendations, and discuss home placement.',
    ],
    details: [
      { label: 'Walk-ins', value: 'Welcome daily 10:30 AM – 7:30 PM' },
      { label: 'Appointments', value: 'Private evening walkthroughs by request' },
      { label: 'Instagram', value: '@vesavarartgallery' },
    ],
    image: artworkTerracottaSculpture,
  },
];

export const ARCHIVAL_PIGMENTS: ArchivalPigment[] = [
  {
    name: 'Mauve Plaster',
    hex: '#988985',
    note: 'Signature Vesavar gallery wall tone',
    isLightSurface: false,
  },
  {
    name: 'Warm Limestone',
    hex: '#e2d9d1',
    note: '1873 veranda lime wash',
    isLightSurface: true,
  },
  {
    name: 'Aged Parchment',
    hex: '#d1c99b',
    note: 'Archival rag paper tint',
    isLightSurface: true,
  },
  {
    name: 'Raw Umber',
    hex: '#554b48',
    note: 'Burma teak rafter finish',
    isLightSurface: false,
  },
  {
    name: 'Oxide Terracotta',
    hex: '#7d4438',
    note: 'Burnished Deccan kiln clay',
    isLightSurface: false,
  },
  {
    name: 'Gallery Alabaster',
    hex: '#f9f8f2',
    note: 'Primary exhibition canvas',
    isLightSurface: true,
  },
];
