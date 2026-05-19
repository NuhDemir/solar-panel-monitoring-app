/**
 * Stats Styles - Responsive StyleSheet definitions
 * Single Responsibility: Styling only
 * Uses Dimensions for responsive scaling
 */

import { StyleSheet, Dimensions, Platform } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive breakpoints
const isSmallDevice = SCREEN_WIDTH < 375;
const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;

// Responsive GIF sizing
const GIF_WIDTH = SCREEN_WIDTH * 0.9;
const GIF_HEIGHT = GIF_WIDTH * 0.8;

// Responsive font scaling
const fontScale = isSmallDevice ? 0.9 : 1;

export const styles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scrollContent: {
    paddingHorizontal: isSmallDevice ? spacing.md : spacing.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.tabBarHeight,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  title: {
    fontSize: isSmallDevice ? typography.fontSize.xxl : typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.neutral.text,
  },
  subtitle: {
    fontSize: typography.fontSize.md * fontScale,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xxs,
  },
  
  // Illustration Container
  illustrationContainer: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  illustration: {
    width: GIF_WIDTH,
    height: GIF_HEIGHT,
  },
  
  // Period Selector Container
  periodSelectorContainer: {
    marginBottom: spacing.lg,
  },
  
  // Summary Cards - Responsive Grid
  summarySection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
marginBottom: spacing.sectionGap,
  },
  
 
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xs,
  },
  sectionTitle: {
    fontSize: typography.fontSize.xl * fontScale,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    flex: 1,
  },
  statsCount: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    backgroundColor: colors.primary.light,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.sm,
  },
  
  // Error
  errorContainer: {
    backgroundColor: colors.error.light,
    padding: spacing.cardPadding,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.error.main,
  },
  errorText: {
    color: colors.error.main,
    fontSize: typography.fontSize.md * fontScale,
    flex: 1,
    fontWeight: typography.fontWeight.medium,
  },
  
  // Empty State
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.huge,
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  emptyText: {
    fontSize: typography.fontSize.md * fontScale,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    lineHeight: typography.fontSize.md * 1.5,
  },
  
  // Loading
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.huge,
  },
  loadingText: {
    marginTop: spacing.lg,
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
  },
});

// Export responsive helpers
export const responsive = {
  isSmallDevice,
  isMediumDevice,
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  fontScale,
};
