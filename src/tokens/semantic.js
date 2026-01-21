import * as t from "./tokens.generated";

export const semantic = {
  color: {
    background: {
      primary: t.colorPrimary,
      secondary: t.colorSecondary,
    },
    text: {
      onPrimary: t.colorOnPrimary,
      onSecondary: t.colorOnSecondary,
    },
    border: {
      primary: t.colorBorderPrimary,
    },
  },
  space: {
    button: {
      paddingX: t.spaceMd,
      paddingY: t.spaceSm,
      radius: t.spaceSm,
    },
  },
  font: {
    button: {
      family: t.fontFamilyBase,
      size: t.fontSizeMd,
      weight: t.fontWeightBold,
    },
  },
  typography: {
    button: {
      family: t.fontFamilyBase,
      size: t.fontSizeMd,
      weight: t.fontWeightBold,
      lineHeight: t.lineHeightMd,
    },

    body: {
      family: t.fontFamilyBase,
      size: t.fontSizeMd,
      weight: t.fontWeightRegular,
      lineHeight: t.lineHeightMd,
    },

    heading: {
      sm: {
        family: t.fontFamilyBase,
        size: t.fontSizeLg,
        weight: t.fontWeightBold,
        lineHeight: t.lineHeightLg,
      },
      md: {
        family: t.fontFamilyBase,
        size: t.fontSizeXl,
        weight: t.fontWeightBold,
        lineHeight: t.lineHeightXl,
      },
      lg: {
        family: t.fontFamilyBase,
        size: t.fontSize2xl,
        weight: t.fontWeightBold,
        lineHeight: t.lineHeight2xl,
      },
    },
  },
};
