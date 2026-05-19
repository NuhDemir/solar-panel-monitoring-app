/**
 * RecommendationCard - Displays a single recommendation
 * Atomic Design: Molecule
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { 
  Sun, Moon, Cloud, Battery, Eye, Tree, Warning, Wrench, 
  Drop, Lightning, Plug, Lightbulb, CheckCircle, Info, 
  WarningCircle, XCircle, Snowflake, ThermometerSimple 
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

// Icon mapping
const ICON_MAP = {
  sun: Sun,
  moon: Moon,
  cloud: Cloud,
  battery: Battery,
  eye: Eye,
  tree: Tree,
  warning: Warning,
  wrench: Wrench,
  droplet: Drop,
  drop: Drop,
  plug: Plug,
  light: Lightbulb,
  angle: ThermometerSimple,
  cable: Lightning,
  snow: Snowflake,
};

// Priority icon mapping
const PRIORITY_ICON_MAP = {
  success: CheckCircle,
  warning: WarningCircle,
  danger: XCircle,
  info: Info,
};

// Priority colors
const PRIORITY_COLORS = {
  success: { bg: colors.success.light, text: colors.success.main },
  warning: { bg: colors.warning.light, text: colors.warning.main },
  danger: { bg: colors.error.light, text: colors.error.main },
  info: { bg: colors.primary.light, text: colors.primary.main },
};

/**
 * RecommendationCard component
 * @param {string} title - Recommendation title
 * @param {string} message - Recommendation message
 * @param {string} icon - Icon name
 * @param {'success'|'warning'|'danger'|'info'} priority - Priority level
 */
const RecommendationCard = ({ title, message, icon = 'light', priority = 'info' }) => {
  const IconComponent = ICON_MAP[icon] || Lightbulb;
  const PriorityIcon = PRIORITY_ICON_MAP[priority] || Info;
  const colorScheme = PRIORITY_COLORS[priority] || PRIORITY_COLORS.info;
  
  return (
    <View style={[styles.container, { backgroundColor: colorScheme.bg }]}>
      <View style={styles.header}>
        <IconComponent color={colorScheme.text} size={24} weight="fill" />
        <Text style={[styles.title, { color: colorScheme.text }]}>{title}</Text>
        <PriorityIcon color={colorScheme.text} size={18} weight="fill" />
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding + 2,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    flex: 1,
  },
  message: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.text,
    lineHeight: 22,
    marginLeft: spacing.xxxl + spacing.xs,
  },
});

export default memo(RecommendationCard);
