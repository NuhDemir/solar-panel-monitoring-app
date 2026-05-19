/**
 * SummaryCard - Summary metric card for forecast
 * Atomic Design: Molecule
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

/**
 * ForecastSummaryCard component
 */
const ForecastSummaryCard = ({ 
  label, 
  value, 
  unit = 'V', 
  icon, 
  color = colors.primary.main 
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
        {icon}
      </View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color }]}>{value}</Text>
        <Text style={[styles.unit, { color }]}>{unit}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: isSmallDevice ? spacing.sm : spacing.cardPadding,
    alignItems: 'center',
    ...shadows.sm,
  },
  iconContainer: {
    width: isSmallDevice ? 36 : 44,
    height: isSmallDevice ? 36 : 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: isSmallDevice ? typography.fontSize.xxs : typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxs,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: isSmallDevice ? typography.fontSize.lg : typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
  },
  unit: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    marginLeft: 2,
  },
});

export default memo(ForecastSummaryCard);
