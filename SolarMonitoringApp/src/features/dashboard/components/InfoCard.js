/**
 * InfoCard Component - Small info card for grid layout
 * Modern Minimalist Design
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const InfoCard = ({ label, value, backgroundColor, valueColor }) => {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.value, { color: valueColor || colors.neutral.text }]}>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'flex-start', // Left align looks more technical
    minHeight: 80,
    // No shadow for flat/clean look on colored cards
    // or very subtle
  },
  label: {
    fontSize: typography.fontSize.xs,
    fontWeight: '600',
    color: colors.neutral.textSecondary,
    opacity: 0.8,
    marginTop: 4,
  },
  value: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});

export default memo(InfoCard);
