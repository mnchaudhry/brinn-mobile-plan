import { type TextToken } from './type.types';

export const FONTS = {
  serif: 'InstrumentSerif_400Regular',
  heading: 'Figtree_600SemiBold',
  headingBold: 'Figtree_700Bold',
  body: 'Nunito_400Regular',
  bodyMedium: 'Nunito_500Medium',
  bodySemi: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_700Bold',
};

export const TEXT = {
  hero: { fontFamily: FONTS.serif, fontSize: 40, lineHeight: 44 },
  title: { fontFamily: FONTS.serif, fontSize: 26, lineHeight: 30, letterSpacing: -0.26 },
  titleSmall: { fontFamily: FONTS.serif, fontSize: 24, lineHeight: 28, letterSpacing: -0.24 },
  quote: { fontFamily: FONTS.serif, fontSize: 21, lineHeight: 25 },
  cardTitle: { fontFamily: FONTS.serif, fontSize: 19, lineHeight: 22 },
  section: { fontFamily: FONTS.heading, fontSize: 17, lineHeight: 22 },
  label: { fontFamily: FONTS.heading, fontSize: 15, lineHeight: 20 },
  body: { fontFamily: FONTS.body, fontSize: 15, lineHeight: 21.75 },
  note: { fontFamily: FONTS.body, fontSize: 14, lineHeight: 19 },
  small: { fontFamily: FONTS.body, fontSize: 13, lineHeight: 18 },
  tiny: { fontFamily: FONTS.body, fontSize: 12, lineHeight: 16 },
  button: { fontFamily: FONTS.bodySemi, fontSize: 15, lineHeight: 20 },
  buttonBold: { fontFamily: FONTS.bodyBold, fontSize: 15, lineHeight: 20 },
  buttonSmall: { fontFamily: FONTS.bodySemi, fontSize: 14, lineHeight: 19 },
  field: { fontFamily: FONTS.body, fontSize: 16, lineHeight: 22 },
} satisfies Record<string, TextToken>;

export const MAX_FONT_SCALE = 1.3;
