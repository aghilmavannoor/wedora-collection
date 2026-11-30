/**
 * Shared wedding content source across all redesigned themes.
 * Keeps every preserved name, family credit, date, venue, photo URL,
 * event itinerary, story chapter, and blessing synchronized while each theme
 * renders its own independent visual architecture and animation suite.
 */
export const WEDDING_SUITES = {
  'floral-romance': {
    id: 'floral-romance',
    coupleNames: 'Aarav & Meera',
    dateDisplay: 'Thursday, 18 February 2027 • 11:15 AM',
    dateShort: 'February 18, 2027',
    targetIso: '2027-02-18T11:15:00+05:30',
    icsStartIso: '2027-02-18T05:45:00Z',
    icsEndIso: '2027-02-18T11:30:00Z',
    venueName: 'The Rosewood Glass Conservatory',
    venueAddress: 'Fateh Sagar Lakefront, Udaipur, Rajasthan',
    letterLines: [
      'Dearest Friends & Beloved Family,',
      'With joyful hearts and the blessings of our elders,',
      'we invite you to celebrate the Haldi, Sangeet & Wedding Vows',
      'of Aarav & Meera amidst blooming roses and candlelight.',
    ],
    schedule: [
      { event: 'Haldi in the Rose Courtyard', time: 'Feb 17 • 10:30 AM', dress: 'Pastel Butter & Ivory' },
      { event: 'Sangeet Under Chiffon Drapes', time: 'Feb 17 • 07:00 PM', dress: 'Blush Silk & Pearls' },
      { event: 'The Morning Garden Vows', time: 'Feb 18 • 11:15 AM', dress: 'Soft Romance Formal' },
    ],
    photos: [
      { src: '/images/gallery/t02-couple.jpg', caption: 'Aarav & Meera — Morning Garden Portraits' },
      { src: '/images/gallery/t02-ceremony.jpg', caption: 'The Blush Peony Ceremony Arch' },
      { src: '/images/gallery/t02-reception.jpg', caption: 'Candlelit Rose & Eucalyptus Tablescape' },
      { src: '/images/cover-02-floral-romance.jpg', caption: 'Pressed Vellum & Silk Ribbon Suite' },
    ],
  },

  'minimal-elegance': {
    id: 'minimal-elegance',
    coupleNames: 'Liam & Clara',
    families: 'The Vance & Lindholm Families · Black Tie Optional',
    dateDisplay: 'Monday, 22 March 2027 • 04:00 PM',
    dateShort: '22 · 03 · 2027',
    targetIso: '2027-03-22T10:30:00Z',
    icsStartIso: '20270322T103000Z',
    icsEndIso: '20270322T173000Z',
    venueName: 'The Travertine Gallery & Pavilion',
    venueAddress: 'Lavelle Road Courtyard, Bengaluru',
    blessingText:
      'Thank you for travelling across cities and seasons to stand beside us. Your warmth turns simple limestone and linen into home.',
    schedule: [
      { num: '01', time: '16:00', title: 'Champagne Courtyard Welcome', place: 'North Travertine Deck' },
      { num: '02', time: '17:00', title: 'Minimalist Pavilion Vows', place: 'Limestone Sanctuary' },
      { num: '03', time: '19:30', title: 'Chef’s Long-Table Dinner', place: 'The Glass Atrium' },
      { num: '04', time: '22:00', title: 'Vinyl Listening & Cocktails', place: 'Gallery Lounge' },
    ],
    photos: [
      { src: '/images/gallery/t03-couple.jpg', caption: '01 / Studio Monolith Portrait' },
      { src: '/images/gallery/t03-ceremony.jpg', caption: '02 / The Travertine Ceremony Pavilion' },
      { src: '/images/gallery/t03-reception.jpg', caption: '03 / Architectural Candlelit Table' },
      { src: '/images/cover-03-minimal-elegance.jpg', caption: '04 / Cotton Paper & Calla Lily Suite' },
    ],
  },

  'dreamy-night': {
    id: 'dreamy-night',
    coupleNames: 'Rohan & Tara',
    dateDisplay: 'Saturday, 21 August 2027 • 06:45 PM',
    dateShort: 'August 21, 2027',
    targetIso: '2027-08-21T13:15:00Z',
    icsStartIso: '20270821T131500Z',
    icsEndIso: '20270821T183000Z',
    venueName: 'Moonlight Pier & Lake Gardens',
    venueAddress: 'Powai Lakeside Promenade, Mumbai',
    chapters: [
      { label: '06:45 PM • TWILIGHT', title: 'Lantern Walk & Sufi Strings', place: 'South Pier Deck' },
      { label: '08:15 PM • MOONRISE', title: 'Starlit Lakeside Vows', place: 'Floating Candle Pavilion' },
      { label: '09:30 PM • MIDNIGHT', title: 'Firefly Lawn Dinner & Dance', place: 'Indigo Garden Terrace' },
    ],
    moonPhases: [
      {
        phase: 'New Moon',
        icon: '🌑',
        date: 'NOVEMBER 2023',
        title: 'First Glance at Midnight',
        story: 'Both skipping an art gallery afterparty, we ended up sharing hot chocolate on a quiet terrace.',
        photoIdx: 0,
      },
      {
        phase: 'Crescent',
        icon: '🌒',
        date: 'JULY 2024',
        title: 'Stargazing on the Coast',
        story: 'Counting shooting stars from the pier while promising to chase clear night skies forever.',
        photoIdx: 1,
      },
      {
        phase: 'Half Moon',
        icon: '🌓',
        date: 'JANUARY 2026',
        title: 'Lantern Proposal on the Lake',
        story: 'Surrounded by glowing glass hurricanes, Rohan asked Tara under a crisp winter moon.',
        photoIdx: 3,
      },
      {
        phase: 'Full Moon',
        icon: '🌕',
        date: 'AUGUST 21, 2027',
        title: 'Our Starlit Wedding Night',
        story: 'Dancing beneath warm filament lights beside tranquil water with everyone we adore.',
        photoIdx: 2,
      },
    ],
    photos: [
      { src: '/images/gallery/t06-couple.jpg', caption: 'Under A Canopy of Warm Starlight' },
      { src: '/images/gallery/t06-ceremony.jpg', caption: 'Lakeside Pier Lantern Aisle' },
      { src: '/images/gallery/t06-reception.jpg', caption: 'Edison Bulb Midnight Dinner' },
      { src: '/images/cover-06-dreamy-night.jpg', caption: 'Crescent Moonlit Water Reflection' },
    ],
  },

  'nature-vibes': {
    id: 'nature-vibes',
    coupleNames: 'Noah & Maya',
    dateDisplay: 'Saturday, 18 September 2027 • 03:30 PM',
    dateShort: 'September 18, 2027',
    targetIso: '2027-09-18T10:00:00Z',
    icsStartIso: '20270918T100000Z',
    icsEndIso: '20270918T163000Z',
    venueName: 'Olive Orchard & Vineyard Estate',
    venueAddress: 'Foothills Trail, Nandi Hills, Karnataka',
    ecoGuide: [
      { title: 'Garden Linen Attire', detail: 'Earthy sage, oatmeal linen, terracotta, and breathable cottons for sunny hills.' },
      { title: 'Zero-Plastic Celebrations', detail: 'Pressed seed-paper menus, ceramic florals, and locally harvested organic courses.' },
      { title: 'Golden Hour Transport', detail: 'Vintage electric shuttles leave the estate gate every 20 minutes from 3:00 PM.' },
    ],
    vineyardSteps: [
      { tag: '3:30 PM', title: 'Olive Grove Welcome', detail: 'Iced rosemary tea & acoustic guitar' },
      { tag: '4:45 PM', title: 'Hilltop Orchard Vows', detail: 'Under the ancient fig & olive canopy' },
      { tag: '7:00 PM', title: 'Harvest Farm-to-Table Feast', detail: 'Long wooden tables under the hills' },
    ],
    photos: [
      { src: '/images/gallery/t07-couple.jpg', caption: 'Golden Hour in the Vineyard Rows', tilt: '-2.2deg' },
      { src: '/images/gallery/t07-ceremony.jpg', caption: 'Nandi Hills Estate Vines & Sunset', tilt: '1.8deg' },
      { src: '/images/gallery/t07-reception.jpg', caption: 'Eucalyptus & Beeswax Farm Table', tilt: '-1.4deg' },
      { src: '/images/cover-07-nature-vibes.jpg', caption: 'Terracotta Seal & Linen Suite', tilt: '2.1deg' },
    ],
  },
};
