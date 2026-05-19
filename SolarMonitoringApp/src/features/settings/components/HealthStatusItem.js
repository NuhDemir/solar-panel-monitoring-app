/**
 * HealthStatusItem - Displays a single health metric
 * Atomic Design: Molecule
 * 
 * Defensive rendering: Falls back gracefully if icon imports fail
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as PhosphorIcons from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

// Icon mapping - using bracket notation for safer access
const ICON_MAP = {
  database: 'Database',
  cloud: 'Cloud',
  clock: 'Clock',
  cpu: 'Cpu',
  timer: 'Timer',
  activity: 'Activity',
};

// Fallback icon emoji when component is unavailable
const ICON_FALLBACK = {
  database: '🗄️',
  cloud: '☁️',
  clock: '🕐',
  cpu: '💻',
  timer: '⏱️',
  activity: '📊',
};

// Status colors
const STATUS_COLORS = {
  success: colors.success,
  warning: colors.warning,
  error: colors.error,
  neutral: { main: colors.neutral.textSecondary, light: colors.neutral.border },
};

/**
 * Safe icon renderer - handles undefined icons gracefully
 */
const renderIcon = (iconKey, color, size) => {
  const iconName = ICON_MAP[iconKey] || ICON_MAP.activity;
  const IconComponent = PhosphorIcons[iconName];
  
  // Defensive check: if icon is not available, render fallback
  if (!IconComponent || typeof IconComponent !== 'function') {
    const fallbackEmoji = ICON_FALLBACK[iconKey] || ICON_FALLBACK.activity;
    return <Text style={{ fontSize: size - 2 }}>{fallbackEmoji}</Text>;
  }
  
  return <IconComponent color={color} size={size} weight="fill" />;
};

/**
 * HealthStatusItem component
 * @param {string} label - Item label
 * @param {string} value - Item value
 * @param {'success'|'warning'|'error'|'neutral'} status - Status type
 * @param {string} icon - Icon name
 */
const HealthStatusItem = ({ label, value, status = 'neutral', icon = 'activity' }) => {
  const colorScheme = STATUS_COLORS[status] || STATUS_COLORS.neutral;
  
  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: colorScheme.light }]}>
        {renderIcon(icon, colorScheme.main, 20)}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      
      <View style={[styles.badge, { backgroundColor: colorScheme.light }]}>
        <Text style={[styles.badgeText, { color: colorScheme.main }]}>
          {status === 'success' ? '✓' : status === 'error' ? '✗' : '–'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.itemGap,
    ...shadows.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  label: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
  },
  value: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.text,
    marginTop: spacing.xxs,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
});

export default memo(HealthStatusItem);
