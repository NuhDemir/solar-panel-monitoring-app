/**
 * Suggestions Styles - All StyleSheet definitions
 * Single Responsibility: Styling only
 */

import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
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
  
  // AI Button
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.ai.main,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxl,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
    ...shadows.lg,
  },
  aiButtonText: {
    color: colors.neutral.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.screenPadding,
  },
  modalContent: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.xl,
    width: '100%',
    maxHeight: SCREEN_HEIGHT * 0.7,
    padding: spacing.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  modalTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.ai.main,
  },
  modalBody: {
    minHeight: 150,
  },
  aiLoadingContainer: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  aiLoadingText: {
    color: colors.neutral.textSecondary,
    fontSize: typography.fontSize.md,
  },
  aiResultContainer: {
    backgroundColor: colors.ai.light,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  aiRecommendationText: {
    fontSize: typography.fontSize.lg,
    lineHeight: 26,
    color: colors.neutral.text,
  },
  aiErrorContainer: {
    backgroundColor: colors.error.light,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  aiErrorText: {
    color: colors.error.main,
    fontSize: typography.fontSize.md,
    flex: 1,
  },
  modalCloseButton: {
    backgroundColor: colors.neutral.border,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  modalCloseText: {
    color: colors.neutral.text,
    fontWeight: typography.fontWeight.semibold,
    fontSize: typography.fontSize.md,
  },
  
  // Status Cards
  statusRow: {
    marginBottom: spacing.md,
  },
  statusCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  statusLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    fontWeight: typography.fontWeight.semibold,
  },
  statusValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginLeft: spacing.xxl + spacing.sm,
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
  
  // Recommendations Section
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  
  // Recommendation Card
  recommendationCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding + 2,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  recHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  recTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    flex: 1,
  },
  recMessage: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.text,
    lineHeight: 22,
    marginLeft: spacing.xxxl + spacing.xs,
  },
  
  // Empty State
  emptyContainer: {
    padding: spacing.huge,
    alignItems: 'center',
    gap: spacing.lg,
  },
  emptyText: {
    color: colors.neutral.textSecondary,
    fontSize: typography.fontSize.md,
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
    color: colors.neutral.textSecondary,
    fontSize: typography.fontSize.md,
  },
  
  // Footer
  footer: {
    marginTop: spacing.xxl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  footerText: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    flex: 1,
  },
});
