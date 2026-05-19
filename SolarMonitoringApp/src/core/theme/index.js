/**
 * Theme barrel export
 */

export { colors, semanticColors } from './colors';
export { typography, textStyles } from './typography';
export { spacing, borderRadius, shadows } from './spacing';

// Combined theme object
import { colors, semanticColors } from './colors';
import { typography, textStyles } from './typography';
import { spacing, borderRadius, shadows } from './spacing';

export const theme = {
  colors,
  semanticColors,
  typography,
  textStyles,
  spacing,
  borderRadius,
  shadows,
};
