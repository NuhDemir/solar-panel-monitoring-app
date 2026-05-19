/**
 * Settings Styles - All StyleSheet definitions
 * Single Responsibility: Styling only
 */

import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GIF_WIDTH = SCREEN_WIDTH * 1;
const GIF_HEIGHT = GIF_WIDTH * 1;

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
  },
  title: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.neutral.text,
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xs,
  },
  

  illustration: {
    width: GIF_WIDTH,
    height: GIF_HEIGHT,
  },
  
  // System Status Card
  systemStatusCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.sectionGap,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  systemStatusContent: {
    flex: 1,
  },
  systemStatusLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.xxs,
  },
  systemStatusValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
  },
  
  // Section
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  
  // Health Items
  healthList: {
    gap: spacing.itemGap,
  },
  healthItem: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  healthItemIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  healthItemContent: {
    flex: 1,
  },
  healthItemLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
  },
  healthItemValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.text,
    marginTop: spacing.xxs,
  },
  healthItemBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.sm,
  },
  healthItemBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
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
  },
  errorText: {
    color: colors.error.main,
    fontSize: typography.fontSize.md,
    flex: 1,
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
  
  // App Info
  appInfoSection: {
    marginTop: spacing.sectionGap,
    padding: spacing.lg,
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  appName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    marginTop: spacing.sm,
  },
  appVersion: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xxs,
  },
  appDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 20,
  },

  // New Styles
  card: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    marginBottom: spacing.sectionGap,
    ...shadows.sm,
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  prefTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.text,
  },
  prefSubtitle: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral.border,
    marginVertical: spacing.sm,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
});
