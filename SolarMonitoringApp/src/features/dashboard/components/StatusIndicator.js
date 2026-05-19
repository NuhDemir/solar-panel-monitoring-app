/**
 * StatusIndicator - Shows system status with icon and label
 * Atomic Design: Molecule
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { 
  CheckCircle, 
  Warning, 
  XCircle, 
  Moon, 
  Info,
  Cloud,
  Sun
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, typography } from '../../../core/theme';

const ICON_MAP = {
  'check-circle': CheckCircle,
  'warning': Warning,
  'x-circle': XCircle,
  'moon': Moon,
  'info': Info,
  'cloud': Cloud,
  'sun': Sun,
};

const COLOR_MAP = {
  success: {
    bg: colors.success.light,
    text: colors.success.main,
  },
  warning: {
    bg: colors.warning.light,
    text: colors.warning.main,
  },
  error: {
    bg: colors.error.light,
    text: colors.error.main,
  },
  neutral: {
    bg: colors.primary.light,
    text: colors.neutral.textSecondary,
  },
};

/**
 * StatusIndicator component
 * @param {string} label - Status label text
 * @param {'success'|'warning'|'error'|'neutral'} color - Color variant
 * @param {string} icon - Icon name from ICON_MAP
 * @param {string} title - Optional title above status
 */
const StatusIndicator = ({ 
  label, 
  color = 'neutral', 
  icon = 'info',
  title = 'Sistem Durumu'
}) => {
  const IconComponent = ICON_MAP[icon] || Info;
  const colorScheme = COLOR_MAP[color] || COLOR_MAP.neutral;
  
  return (
    <View style={[styles.container, { backgroundColor: colorScheme.bg }]}>
      <View style={styles.header}>
        <IconComponent color={colorScheme.text} size={20} weight="fill" />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={[styles.label, { color: colorScheme.text }]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    fontWeight: typography.fontWeight.semibold,
  },
  label: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginLeft: spacing.xxl + spacing.sm,
  },
});

export default memo(StatusIndicator);
