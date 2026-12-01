import PeachNikahPreview from './PeachNikahPreview';
import RoyalNikahPreview from './RoyalNikahPreview';
import VelvetBlossomPreview from './VelvetBlossomPreview';
import FloralRomancePreview from './FloralRomancePreview';
import MinimalElegancePreview from './MinimalElegancePreview';
import DreamyNightPreview from './DreamyNightPreview';
import NatureVibesPreview from './NatureVibesPreview';
import GoldenMandapPreview from './GoldenMandapPreview';
import KasavuHeritagePreview from './KasavuHeritagePreview';

// Registry mapping design IDs from designs.js to live interactive invitation components.
export const TEMPLATE_COMPONENTS = {
  'peach-nikah': PeachNikahPreview,
  'royal-nikah': RoyalNikahPreview,
  'velvet-blossom': VelvetBlossomPreview,
  'floral-romance': FloralRomancePreview,
  'minimal-elegance': MinimalElegancePreview,
  'dreamy-night': DreamyNightPreview,
  'nature-vibes': NatureVibesPreview,
  'golden-mandap': GoldenMandapPreview,
  'kasavu-heritage': KasavuHeritagePreview,
};
