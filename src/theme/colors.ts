export const colors = {
  // Backgrounds
  bgBase: '#0b0d13',       // Void — app background (matches logo background)
  surface1: '#0d1117',     // Cave — cards, bottom sheets
  surface2: '#131820',     // Dusk — elevated surfaces, modals
  surface3: '#1a2230',     // Twilight — highest elevation, active states, dividers

  // Accents
  primary: '#43B1E8',      // Akasha — CTAs, progress rings, active states
  alert: '#7999C1',        // Vayu — secondary accent, muted text, inactive
  data: '#AAA8D6',         // Chandra — ambient glows, data viz, decorative text
  warm: '#F59E0B',         // Agni — highlights, warnings, high exposure

  // Text
  textPrimary: '#F8F9FA',
  textMuted: '#7999C1',    // Vayu — secondary text

  // Semantic
  border: '#1a2230',
  overlay: 'rgba(0,0,0,0.7)',
} as const;

export type Color = keyof typeof colors;
