// Single source of truth for WEDORA invitation models.
// Adding a new wedding invitation design only requires adding a template component
// and appending one object to INVITATION_DESIGNS.

export const WHATSAPP_NUMBER = '919400668837';
export const WHATSAPP_DISPLAY = '94006 68837';

export function getWedoraWhatsappUrl(designTitle) {
  const text = designTitle
    ? `Hi WEDORA! I explored your collection and would love to personalize "${designTitle}" for our wedding website.`
    : `Hi WEDORA! I scanned your card and would like to create a custom wedding invitation website.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const DESIGN_CATEGORIES = [
  'All Designs',
  'Royal',
  'Floral',
  'Minimal',
  'Traditional',
  'Modern',
];

export const INVITATION_DESIGNS = [
  {
    id: 'peach-nikah',
    number: '01',
    name: 'Peach Nikah',
    subtitle: 'Soft & Sacred',
    description:
      'Blush-peach wax-seal envelope opening, Qur’anic verses, family introductions, Hijri calendar, live countdown & Kozhikode ceremony pass.',
    categories: ['Royal', 'Floral', 'Traditional'],
    coverImage: '/images/cover-01-sinan-peach.jpg',
    palette: ['#FAF7F2', '#F3C7D5', '#C9A84C'],
    styleTag: 'Peach Envelope & Sacred Nikah',
    externalUrl: 'https://sinannasleena-peach.vercel.app/',
    isExternalLive: true,
    coupleExample: 'Muhammed Sinan & Nasleena Nasrin',
  },
  {
    id: 'royal-nikah',
    number: '02',
    name: 'Royal Nikah',
    subtitle: 'Elegant & Timeless',
    description:
      'Bespoke hands-opening envelope kinematics, 3D unfolding decree, Islamic mihrab arches & ambient gold petals.',
    categories: ['Royal', 'Traditional'],
    coverImage: '/images/cover-01-royal-nikah.jpg',
    palette: ['#3E0F1A', '#C5A059', '#FAF8F5'],
    styleTag: '3D Envelope & Sacred Nikah',
    externalUrl: 'https://irfanweddingfinu.vercel.app/',
    isExternalLive: true,
    coupleExample: 'Irfan Hameed & Fathima Finu M K',
  },
  {
    id: 'velvet-blossom',
    number: '03',
    name: 'Velvet Blossom',
    subtitle: 'Editorial & Romantic',
    description:
      'Velvet-plum split-curtain veil, rotating orbital monogram seal, story chapters, full-screen portrait gallery & interactive map.',
    categories: ['Royal', 'Floral', 'Modern'],
    coverImage: '/images/cover-02-velvet-blossom.jpg',
    palette: ['#2C1528', '#C58B72', '#FCF8F5'],
    styleTag: 'Velvet Curtain & Rose Champagne',
    standaloneUrl: '/velvet-blossom/',
    isExternalLive: false,
    coupleExample: 'Zayd Rahman & Ayla Mariam',
  },
  {
    id: 'floral-romance',
    number: '04',
    name: 'Floral Romance',
    subtitle: 'Soft & Graceful',
    description:
      'Realistic hands opening a blush floral 3D card, GSAP blooming garden sections, floral clock, road trip & petal album.',
    categories: ['Floral'],
    coverImage: '/images/cover-02-floral-romance.jpg',
    palette: ['#FFF8F6', '#C88A8E', '#7C907A'],
    styleTag: 'Hands Unseal & Floral Garden',
    isExternalLive: false,
    coupleExample: 'Aarav & Meera',
  },
  {
    id: 'minimal-elegance',
    number: '05',
    name: 'Minimal Elegance',
    subtitle: 'Simple & Stylish',
    description:
      'Hands-opening cotton paper folio, sliding diptych panels, vertical editorial line, split-flap clock, minimal road & horizontal gallery.',
    categories: ['Minimal', 'Modern'],
    coverImage: '/images/cover-03-minimal-elegance.jpg',
    palette: ['#FBFBF9', '#E6DFD5', '#1C1A17'],
    styleTag: 'Editorial Folio & Split-Flap',
    isExternalLive: false,
    coupleExample: 'Liam & Clara',
  },
  {
    id: 'dreamy-night',
    number: '06',
    name: 'Dreamy Night',
    subtitle: 'Magical & Romantic',
    description:
      'Hands-unsealing midnight navy folio with golden glow, twin star-orb couple portraits, golden quill parchment, rotating lunar calendar, astronomical clock, starry carriage & constellation blessing.',
    categories: ['Modern', 'Royal'],
    coverImage: '/images/cover-06-dreamy-night.jpg',
    palette: ['#0A0F24', '#1E284D', '#E8D5A7'],
    styleTag: 'Midnight Folio & Celestial Sky',
    isExternalLive: false,
    coupleExample: 'Rohan & Tara',
  },
  {
    id: 'nature-vibes',
    number: '07',
    name: 'Nature Vibes',
    subtitle: 'Fresh & Elegant',
    description:
      'Botanical ivory hands-opening folio, growing branch couple portrait, timber parchment letter, hanging tree calendar, rotating wood clock, countryside vintage car & sprouting seed blessing.',
    categories: ['Floral', 'Minimal'],
    coverImage: '/images/cover-07-nature-vibes.jpg',
    palette: ['#F4F0E8', '#4A5D46', '#B87A5D'],
    styleTag: 'Botanical Estate & Orchard',
    isExternalLive: false,
    coupleExample: 'Noah & Maya',
  },
  {
    id: 'golden-mandap',
    number: '08',
    name: 'Golden Mandap',
    subtitle: 'Auspicious & Divine',
    description:
      'Brass lamp ignition & unrolling temple decree scroll, 3D parallax golden pavilion, equalizer divider & Thrissur Maps.',
    categories: ['Traditional', 'Royal'],
    coverImage: '/images/cover-09-golden-mandap.jpg',
    palette: ['#FAF5ED', '#4A1224', '#F5A623'],
    styleTag: 'Brass Lamp & Decree Scroll',
    isExternalLive: false,
    coupleExample: 'Karthik Menon & Devika Nair',
  },
  {
    id: 'kasavu-heritage',
    number: '09',
    name: 'Kasavu Heritage',
    subtitle: 'Classic & Sacred',
    description:
      '3D emerald hardcover book flip, kasavu gold arch, rising masked couple reveal, scalloped wave & Kochi temple directions.',
    categories: ['Traditional', 'Royal'],
    coverImage: '/images/cover-10-kasavu-heritage.jpg',
    palette: ['#0E3B2C', '#D2AA55', '#F8F1E1'],
    styleTag: '3D Book Flip & Kasavu Arch',
    isExternalLive: false,
    coupleExample: 'Nikhil Varma & Sreelakshmi Menon',
  },
];
