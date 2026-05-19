/**
 * EfficiencyCard Component
 * Modern design with progress bar visualization
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Gauge } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';
import { THRESHOLDS } from '../../../core/config';

/**
 * Get color based on efficiency
 */
const getEfficiencyColor = (efficiency) => {
  if (efficiency >= THRESHOLDS.HIGH_EFFICIENCY) return colors.success.main;
  if (efficiency >= THRESHOLDS.MEDIUM_EFFICIENCY) return colors.warning.main;
  return colors.error.main;
};

const EfficiencyCard = ({ efficiency = 0 }) => {
  const activeColor = getEfficiencyColor(efficiency);
  const percent = Math.min(Math.max(efficiency, 0), 100);

  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={[styles.iconBadge, { backgroundColor: activeColor + '20' }]}>
            <Gauge color={activeColor} size={18} weight="fill" />
          </View>
          <Text style={styles.label}>Sistem Verimliliği</Text>
        </View>
        <Text style={[styles.valueText, { color: activeColor }]}>
          {efficiency.toFixed(0)}%
        </Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.track}>
        <View 
          style={[
            styles.fill, 
            { 
              width: `${percent}%`,
              backgroundColor: activeColor
            }
          ]} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginBottom: spacing.md,
    // Modern soft shadow
    shadowColor: colors.neutral.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.neutral.border, // Very subtle border
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBadge: {
    padding: 6,
    borderRadius: borderRadius.full,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
    color: colors.neutral.text,
  },
  valueText: {
    fontSize: typography.fontSize.xl,
    fontWeight: '800',
  },
  track: {
    height: 10,
    backgroundColor: colors.neutral.background,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
  },
});

export default memo(EfficiencyCard);
