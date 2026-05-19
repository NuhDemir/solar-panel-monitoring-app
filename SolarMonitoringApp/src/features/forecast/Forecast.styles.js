/**
 * Forecast Styles - Responsive StyleSheet definitions
 * Single Responsibility: Styling only
 */

import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

// Responsive GIF sizing
const GIF_WIDTH = SCREEN_WIDTH * 1;
const GIF_HEIGHT = GIF_WIDTH * 1;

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
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xxs,
  },
  
 
  illustration: {
    width: GIF_WIDTH,
    height: GIF_HEIGHT,
  },
  
  // Summary Grid
  summarySection: {
    flexDirection: 'row',
    gap: spacing.itemGap,
    marginBottom: spacing.lg,
  },
  
  // Hourly Scroll
  hourlySection: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    flex: 1,
  },
  sectionCount: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    backgroundColor: colors.primary.light,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.sm,
  },
  hourlyScroll: {
    marginHorizontal: -spacing.screenPadding,
    paddingHorizontal: spacing.screenPadding,
  },
  
  // Daily List
  dailySection: {
    marginTop: spacing.sm,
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
    fontSize: typography.fontSize.md,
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
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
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
