import * as g from "./tokens.generated";
export { semantic } from "./semantic";
export { colors } from "./colors";

export const tokens = {
  space: {
    xs: g.SpaceXs,
    sm: g.SpaceSm,
    md: g.SpaceMd,
    lg: g.SpaceLg,
  },

  font: {
    family: {
      base: g.FontFamilyBase,
    },
    size: {
      sm: g.FontSizeSm,
      md: g.FontSizeMd,
      lg: g.FontSizeLg,
    },
    weight: {
      regular: g.FontWeightRegular,
      bold: g.FontWeightBold,
    },
  },
};
