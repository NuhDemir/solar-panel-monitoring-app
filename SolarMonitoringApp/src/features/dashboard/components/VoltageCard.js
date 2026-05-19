/**
 * VoltageCard - Displays current voltage value
 * Atomic Design: Molecule
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Lightning } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

/**
 * VoltageCard component
 * @param {number} voltage - Current voltage value
 * @param {number} expectedVoltage - Expected voltage value
 * @param {'success'|'warning'|'error'|'neutral'} status - Status for color
 */
const VoltageCard = ({ voltage = 0, expectedVoltage = 0, status = 'neutral' }) => {
  const statusColors = {
    success: colors.success.main,
    warning: colors.warning.main,
    error: colors.error.main,
    neutral: colors.neutral.disabled,
  };
  
  const color = statusColors[status] || statusColors.neutral;
  
  return (
    <View style={styles.container}>
      <Lightning color={color} size={32} weight="fill" />
      <View style={styles.content}>
        <Text style={[styles.value, { color }]}>
          {voltage.toFixed(2)}
          <Text style={styles.unit}>V</Text>
        </Text>
        <Text style={styles.label}>Anlık Voltaj</Text>
        {expectedVoltage > 0 && (
          <Text style={styles.expected}>
            Beklenen: {expectedVoltage.toFixed(1)}V
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    gap: spacing.lg,
    ...shadows.md,
  },
  content: {
    flex: 1,
  },
  value: {
    fontSize: typography.fontSize.display,
    fontWeight: typography.fontWeight.bold,
  },
  unit: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.medium,
  },
  label: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xs,
  },
  expected: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.disabled,
    marginTop: spacing.xxs,
  },
});

export default memo(VoltageCard);
