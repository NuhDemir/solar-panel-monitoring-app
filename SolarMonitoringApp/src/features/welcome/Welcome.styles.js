/**
 * Welcome Styles - Responsive StyleSheet definitions
 * Single Responsibility: Styling only
 */

import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// GIF sizing - fit screen width
const GIF_SIZE = SCREEN_WIDTH * 0.85;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  
  // Slider setup
  slideContent: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
  },
  
  // Header
  headerContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
  },
  title: {
    fontSize: 32,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.primary.dark,
    textAlign: 'center',
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: typography.fontSize.lg,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    fontWeight: typography.fontWeight.medium,
    lineHeight: 28,
    maxWidth: '85%',
  },
  
  // Animation
  animationContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: spacing.lg,
    height: GIF_SIZE,
  },
  gif: {
    width: GIF_SIZE,
    height: GIF_SIZE,
  },
  
  // Navigation Section (Dots and Button)
  navContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.huge, // Safe area padding
    alignItems: 'center',
    backgroundColor: colors.neutral.background,
  },
  
  // Dots
  paginationContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary.main,
  },
  
  // Button
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary.main,
    width: '100%',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    ...shadows.md,
  },
  buttonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.white,
  },
  
  // Skip button (optional)
  skipButton: {
    position: 'absolute',
    top: spacing.xl * 2, // StatusBar padding
    right: spacing.lg,
    zIndex: 10,
    padding: spacing.sm,
  },
  skipText: {
    color: colors.neutral.textSecondary,
    fontWeight: typography.fontWeight.semibold,
    fontSize: typography.fontSize.md,
  },
});
