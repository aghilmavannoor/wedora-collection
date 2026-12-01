# WEDORA — Premium Wedding Invitation Collection

Public QR-landing showcase and live interactive model explorer for **WEDORA** (*"Your Love Story. Beautifully Online."*).

## Highlights
- **Luxury Brand Identity**: Warm cream, ivory, champagne gold & espresso typography matching the WEDORA card (`W` monogram + star crown, cursive *Collection* foil accent, roses, baby's breath & intertwined wedding rings).
- **Interactive Category Filters**: `All Designs`, `Royal`, `Floral`, `Minimal`, `Traditional`, `Modern`.
- **9 Distinct Invitation Models**:
  1. **Peach Nikah** — *Soft & Sacred* (live connected showcase of `https://sinannasleena-peach.vercel.app/`)
  2. **Royal Nikah** — *Elegant & Timeless* (live connected showcase of `https://irfanweddingfinu.vercel.app/`)
  3. **Velvet Blossom** — *Editorial & Romantic* (standalone `/velvet-blossom/` experience with plum split-curtain veil, orbital monogram seal & interactive story)
  4. **Floral Romance** — *Soft & Graceful* (realistic hands-opening botanical card, blooming rose composition, handwritten envelope letter, garden calendar, floral clock, road journey & petal album)
  5. **Minimal Elegance** — *Simple & Stylish* (cotton paper folio opening, sliding portrait diptych, vertical editorial spine, assembling typographic calendar, split-flap clock, minimal route & horizontal gallery)
  6. **Dreamy Night** — *Magical & Romantic* (midnight navy & gold hands opening, glowing star-orb couple portraits, golden quill parchment, rotating lunar calendar, astronomical clock, starry carriage & constellation blessing)
  7. **Nature Vibes** — *Fresh & Elegant* (botanical ivory hands opening, growing branch portrait arches, timber-surface parchment, hanging tree ornament calendar, wood ring clock, countryside vintage car & sprouting seed blessing)
  8. **Golden Mandap** — *Auspicious & Divine* (brass lamp ignition, temple decree scroll, 3D parallax mandap & Thrissur directions)
  9. **Kasavu Heritage** — *Classic & Sacred* (emerald hardcover 3D book flip, kasavu gold arch & Kochi temple celebration)
- **One-by-One Guided Live Preview**: Customers can click any card or step sequentially (`01 -> 09`) with Previous/Next controls, switch between Desktop and Mobile phone frames, test each invitation's interactive reveal, countdown, map pass & RSVP, and return seamlessly to the collection.
- **Direct WhatsApp Concierge**: Pre-filled WhatsApp inquiries to `94006 68837`.

## Expanding With New Models
1. Create a new template component inside `src/templates/`.
2. Register it in `src/templates/index.js`.
3. Add its metadata and cover image path to `INVITATION_DESIGNS` in `src/data/designs.js`.

## Development & Build
```bash
npm install
npm run dev
npm run build
```
