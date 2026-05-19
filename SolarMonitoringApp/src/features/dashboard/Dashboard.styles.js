/**
 * Dashboard Styles - All StyleSheet definitions
 * Single Responsibility: Styling only
 * Matches the provided premium design
 */

import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GIF_WIDTH = SCREEN_WIDTH;
const GIF_HEIGHT = GIF_WIDTH;

export const styles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scrollContent: {
    padding: spacing.screenPadding,
    paddingBottom: spacing.tabBarHeight,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
    zIndex: 10, // Ensure header stays on top
    position: 'relative',
  },
  greeting: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.primary.dark,
  },
  subGreeting: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xxs,
  },
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
  },
  statusText: {
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.sm,
  },
  
  // Illustration (GIF)
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  illustration: {
    width: GIF_WIDTH,
    height: GIF_HEIGHT,
  },
  
  // Error
  errorContainer: {
    backgroundColor: colors.error.light,
    padding: spacing.cardPadding,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.error.main,
  },
  errorTitle: {
    color: colors.error.main,
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.sm,
    marginBottom: spacing.xxs,
  },
  errorText: {
    color: colors.primary.dark,
    fontSize: typography.fontSize.sm,
  },
  errorHint: {
    color: colors.neutral.textSecondary,
    fontSize: typography.fontSize.xs,
    marginTop: spacing.sm,
  },
  
  // Main Voltage Card
  mainCard: {
    backgroundColor: colors.primary.light,
    borderWidth: 2,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.md,
    alignItems: 'center',
    ...shadows.lg,
  },
  cardLabel: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary.main,
    marginBottom: spacing.sm,
  },
  voltageValue: {
    fontSize: 52,
    fontWeight: typography.fontWeight.black,
    color: colors.primary.dark,
  },
  unit: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.semibold,
  },
  expectedText: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginTop: spacing.sm,
  },
  
  // Efficiency Card
  efficiencyCard: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    ...shadows.sm,
  },
  efficiencyLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.xxs,
  },
  efficiencyValue: {
    fontSize: 36,
    fontWeight: typography.fontWeight.extrabold,
  },
  
  // Grid Layout
  grid: {
    flexDirection: 'row',
    gap: spacing.itemGap,
    marginBottom: spacing.md,
  },
  
  // Small Info Cards
  smallCard: {
    flex: 1,
    padding: spacing.cardPadding,
    borderRadius: borderRadius.lg,
    gap: spacing.xxs,
    ...shadows.sm,
  },
  smallCardLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.textSecondary,
  },
  smallCardValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  
  // Loading
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
  },
  
  // Last Updated Footer
  lastUpdated: {
    textAlign: 'center',
    color: colors.neutral.textSecondary,
    fontSize: typography.fontSize.xs,
    marginTop: spacing.xxl,
  },
});
