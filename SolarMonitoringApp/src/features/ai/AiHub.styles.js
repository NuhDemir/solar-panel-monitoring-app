/**
 * AI Hub Styles
 * Theme: Modern, Futuristic, Dark/Purple accents
 */

import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scrollContent: {
    padding: spacing.screenPadding,
    paddingBottom: spacing.tabBarHeight + spacing.xl,
  },
  
  // Header
  header: {
    marginBottom: spacing.xl,
    marginTop: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.neutral.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
    marginTop: 4,
  },
  
  // AI Identity Card
  identityCard: {
    backgroundColor: colors.ai.main,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...shadows.md,
    overflow: 'hidden',
    position: 'relative',
  },
  identityContent: {
    position: 'relative',
    zIndex: 2,
  },
  identityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  identityTitle: {
    color: colors.neutral.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  identityText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: typography.fontSize.md,
    lineHeight: 24,
  },
  identityBgIcon: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    opacity: 0.15,
  },
  
  // Grid Layout
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  
  // Diagnostic Section
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  diagnosticList: {
    gap: spacing.md,
  },
});
