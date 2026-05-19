import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scrollContent: {
    padding: spacing.screenPadding,
    paddingBottom: spacing.tabBarHeight,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary.dark,
    marginBottom: spacing.xxs,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
  },
  
  // Section Box
  section: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '700',
    color: colors.primary.main,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  
  // Highlight Card
  highlightCard: {
    backgroundColor: colors.primary.main,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  highlightTitle: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  highlightValue: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.neutral.white,
    letterSpacing: -0.5,
  },
  highlightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
    gap: 4,
  },
  trendText: {
    color: colors.neutral.white,
    fontWeight: '700',
    fontSize: typography.fontSize.xs,
  },

  // Grid
  grid: {
    flexDirection: 'row',
    gap: spacing.itemGap,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  statLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  statValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: '800',
    color: colors.neutral.text,
  },
  statUnit: {
    fontSize: typography.fontSize.xs,
    fontWeight: '600',
    color: colors.neutral.textSecondary,
  },

  // Progress Bar
  progressContainer: {
    marginBottom: spacing.md,
  },
  track: {
    height: 12,
    backgroundColor: colors.neutral.border,
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  fill: {
    height: '100%',
    backgroundColor: colors.success.main,
    borderRadius: 6,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    fontWeight: '500',
  },

  // Settings inputs
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
    color: colors.neutral.text,
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.neutral.border,
    borderRadius: borderRadius.md,
    backgroundColor: colors.neutral.background,
    paddingHorizontal: spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm,
    fontSize: typography.fontSize.md,
    color: colors.neutral.text,
    fontWeight: '600',
  },
  inputSuffix: {
    fontWeight: '600',
    color: colors.neutral.textSecondary,
    marginLeft: spacing.xs,
  },
  
  // Save button
  saveButton: {
    backgroundColor: colors.primary.main,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  saveButtonText: {
    color: colors.neutral.white,
    fontWeight: '700',
    fontSize: typography.fontSize.md,
  },
});
