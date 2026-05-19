/**
 * Color Palette - Single source of truth for all colors
 * Organized by semantic meaning
 */

export const colors = {
  // Primary Brand Colors
  primary: {
    main: '#3da9fc',
    light: '#d8eefe',
    dark: '#094067',
    contrast: '#ffffff',
  },
  
  // Status Colors
  success: {
    main: '#2cb67d',
    light: '#d7ffb8',
    dark: '#1a8756',
  },
  
  warning: {
    main: '#ffbc0a',
    light: '#fff4d1',
    dark: '#cc9600',
  },
  
  error: {
    main: '#ef4565',
    light: '#ffdfe0',
    dark: '#c73550',
  },
  
  // Neutral Colors
  neutral: {
    white: '#ffffff',
    background: '#f8fbff',
    surface: '#ffffff',
    border: '#f0f7ff',
    disabled: '#90b4ce',
    text: '#094067',
    textSecondary: '#5f6c7b',
  },
  
  // Special Colors
  ai: {
    main: '#8b5cf6',
    light: '#ede9fe',
    dark: '#6d28d9',
  },
  
  night: {
    main: '#5f6c7b',
    light: '#f0f7ff',
  },
  
  // Info/Rain colors
  info: {
    main: '#3498db',
    light: '#e0f2fe',
    dark: '#2980b9',
  },
};

// Semantic color aliases for easier usage
export const semanticColors = {
  background: colors.neutral.background,
  surface: colors.neutral.surface,
  text: colors.neutral.text,
  textSecondary: colors.neutral.textSecondary,
  border: colors.neutral.border,
  
  // Status mapping
  statusNormal: colors.success.main,
  statusWarning: colors.warning.main,
  statusCritical: colors.error.main,
  statusNight: colors.night.main,
};
