// Reusable wedding invitation configuration.
// Replace couple names, dates, story chapters, venue links, and image paths
// to customize this invitation model for any couple.

export const INVITATION_CONFIG = {
  brand: {
    name: 'WEDORA',
    designName: 'Velvet Blossom',
    designSubtitle: 'Plum & Rose Champagne Edition',
    whatsappNumber: '919400668837',
  },
  couple: {
    groomFirst: 'Zayd',
    groomFull: 'Zayd Rahman',
    groomParents: 'Son of Mr. Tariq Rahman & Mrs. Naseema Tariq',
    groomBio:
      'An architect of quiet light and timeless spaces, drawn to dawn coffees, coastal roads, and unhurried conversations.',
    groomPortrait: '/images/groom-portrait.jpg',

    brideFirst: 'Ayla',
    brideFull: 'Ayla Mariam',
    brideParents: 'Daughter of Mr. Faisal Kareem & Mrs. Shamna Faisal',
    brideBio:
      'A botanical illustrator who collects pressed roses, handwritten postcards, and warm stories told under golden light.',
    bridePortrait: '/images/bride-portrait.jpg',

    monogramLeft: 'Z',
    monogramRight: 'A',
    sealRingText: 'ZAYD · AYLA · 2027 · KOCHI · ',
    hashtag: '#ZaydAndAyla2027',
  },
  wedding: {
    eyebrow: 'With the blessings of both families',
    headline: 'Are Tying the Knot',
    tagline: 'Two Souls, One Sacred Promise',
    dateDisplay: 'Sunday, 21 November 2027',
    dateNumeric: '21 . 11 . 2027',
    city: 'Kochi, Kerala',
    ceremonyStartIso: '2027-11-21T11:30:00+05:30',
    ceremonyEndIso: '2027-11-21T16:30:00+05:30',
    rsvpDeadline: '5 November 2027',
  },
  assets: {
    heroCouple: '/images/hero-couple.jpg',
    storyCouple: '/images/story-couple.jpg',
    floralBackdrop: '/images/floral-backdrop.jpg',
    stationeryCover: '/images/cover-velvet-blossom.jpg',
  },
  story: {
    eyebrow: 'OUR STORY',
    title: 'How Forever Found Us',
    quote:
      '“What began as a chance conversation beside a sunlit courtyard bookshop slowly grew into our safest home.”',
    chapters: [
      {
        number: '01',
        season: 'Autumn 2024',
        title: 'The Rain-Washed Courtyard',
        summary:
          'We first met at an architectural heritage exhibit in Fort Kochi, reaching for the same sketch monograph just as an afternoon monsoon shower swept across the veranda.',
      },
      {
        number: '02',
        season: 'Winter 2025',
        title: 'Lanterns by the Backwaters',
        summary:
          'Two hours of cardamom tea turned into evening walks beneath brass lanterns, discovering shared dreams of quiet mornings, family warmth, and coastal travels.',
      },
      {
        number: '03',
        season: 'Spring 2026',
        title: 'A Quiet Yes in Bloom',
        summary:
          'Surrounded by white garden roses and the heartfelt duas of both families, we promised our tomorrows to one another.',
      },
    ],
  },
  events: {
    eyebrow: 'WEDDING ITINERARY',
    title: 'Celebrate With Us',
    subtitle: 'Three cherished gatherings leading up to our forever.',
    list: [
      {
        id: 'mehendi',
        kind: 'sparkle',
        name: 'Mehendi & Sangeet Eve',
        subtitle: 'Henna, acoustic strings & warm lantern glow',
        date: 'Saturday, 20 November 2027',
        time: '06:30 PM – 10:00 PM',
        venue: 'Veranda Courtyard, Bolgatty Island',
        attire: 'Dusty Rose, Sage & Champagne',
        mapUrl: 'https://maps.google.com/?q=Bolgatty+Palace+Kochi+Kerala',
      },
      {
        id: 'nikah',
        kind: 'moon',
        name: 'The Sacred Nikah',
        subtitle: 'Solemn vows, prayers & family blessings',
        date: 'Sunday, 21 November 2027',
        time: '11:30 AM – 01:00 PM',
        venue: 'Grand Durbar Pavilion, Bolgatty',
        attire: 'Pearl Ivory & Antique Gold',
        mapUrl: 'https://maps.google.com/?q=Bolgatty+Palace+Kochi+Kerala',
      },
      {
        id: 'walima',
        kind: 'sun',
        name: 'Wedding Feast & Reception',
        subtitle: 'Afternoon banquet overlooking the waters',
        date: 'Sunday, 21 November 2027',
        time: '01:30 PM – 04:30 PM',
        venue: 'Waterfront Lawn Pavilion, Kochi',
        attire: 'Velvet Plum & Soft Pastel Formal',
        mapUrl: 'https://maps.google.com/?q=Bolgatty+Palace+Kochi+Kerala',
      },
    ],
  },
  gallery: {
    eyebrow: 'GALLERY',
    title: 'Moments Held in Light',
    subtitle: 'Tap any portrait to inspect it up close',
    items: [
      {
        id: 'g1',
        src: '/images/gallery-1.jpg',
        title: 'Candlelit Conservatory',
        caption: 'Quiet stillness framed by ivory peonies and glowing brass lanterns.',
      },
      {
        id: 'g2',
        src: '/images/gallery-2.jpg',
        title: 'Promises in Gold & Roses',
        caption: 'Hennaed hands, heirloom rings, and garden blooms gathered for forever.',
      },
      {
        id: 'g3',
        src: '/images/gallery-3.jpg',
        title: 'Twilight Archway',
        caption: 'Beneath jasmine garlands as dusk settles over calm coastal waters.',
      },
      {
        id: 'g4',
        src: '/images/gallery-4.jpg',
        title: 'Petals & Laughter',
        caption: 'A joyful shower of ivory and rose petals under string lights.',
      },
    ],
  },
  venue: {
    eyebrow: 'THE VENUE',
    name: 'Bolgatty Island Waterfront Pavilion',
    address: 'Mulavukad, Ernakulam, Kochi, Kerala 682504',
    mapUrl: 'https://maps.google.com/?q=Bolgatty+Palace+Kochi+Kerala',
    embedUrl:
      'https://maps.google.com/maps?q=Bolgatty%20Palace%20Kochi%20Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed',
    notes: [
      'Complimentary valet & guest parking inside the island pavilion grounds',
      '15 minutes from Ernakulam city center via Goshree Bridge',
      '40 minutes from Cochin International Airport (COK)',
    ],
  },
  blessing: {
    arabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
    translation: '“And We created you in pairs.”',
    citation: 'QUR’AN 78:8',
  },
  closing: {
    title: 'Until We Celebrate Together',
    note: 'Thank you for blessing our new beginning with your prayers, warmth, and presence.',
    signaturePrefix: 'With endless gratitude,',
    families: 'Zayd & Ayla • Rahman & Kareem Families',
  },
};
