// Font family names — must match the keys passed to Font.loadAsync in _layout.tsx
export const fonts = {
  circularBook: 'CircularStd-Book',
  circularMedium: 'CircularStd-Medium',
  circularBold: 'CircularStd-Bold',
  circularBlack: 'CircularStd-Black',
  sqMarketLight: 'SQMarket-Light',
  sqMarketBold: 'SQMarket-Bold',
  cormorantItalic: 'CormorantGaramond-Italic',
} as const;

export const type = {
  // App title / wordmark
  wordmark: {
    fontFamily: fonts.circularBold,
    fontSize: 36,
    letterSpacing: -0.7,
    color: '#F8F9FA',
  },

  // Screen headings
  heading: {
    fontFamily: fonts.circularBold,
    fontSize: 26,
    letterSpacing: -0.5,
    color: '#F8F9FA',
  },

  headingLg: {
    fontFamily: fonts.circularBold,
    fontSize: 30,
    letterSpacing: -0.6,
    color: '#F8F9FA',
  },

  // Body text
  body: {
    fontFamily: fonts.circularBook,
    fontSize: 17,
    lineHeight: 26,
    color: '#F8F9FA',
  },

  bodyLg: {
    fontFamily: fonts.circularBook,
    fontSize: 20,
    lineHeight: 32,
    color: '#F8F9FA',
  },

  // Decorative italic (Cormorant Garamond)
  decorative: {
    fontFamily: fonts.cormorantItalic,
    fontSize: 15,
    color: '#AAA8D6',
  },

  // Label / eyebrow (SQ Market)
  label: {
    fontFamily: fonts.sqMarketBold,
    fontSize: 10,
    letterSpacing: 3.5,
    textTransform: 'uppercase' as const,
    color: '#7999C1',
  },

  // Score number (SQ Market Light, tabular)
  score: {
    fontFamily: fonts.sqMarketLight,
    fontSize: 64,
    letterSpacing: -1,
    color: '#F8F9FA',
  },

  scoreSm: {
    fontFamily: fonts.sqMarketLight,
    fontSize: 36,
    letterSpacing: -0.5,
    color: '#F8F9FA',
  },
} as const;
