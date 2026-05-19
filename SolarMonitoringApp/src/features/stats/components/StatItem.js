/**
 * StatItem - Responsive stat record display
 * Atomic Design: Molecule
 * 
 * Features:
 * - Responsive layout for different screen sizes
 * - Colored indicators for voltage values
 * - Badge for measurement count
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { TrendUp, TrendDown, Lightning } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

/**
 * StatItem component
 * @param {string} label - Time/date label
 * @param {string} avgVoltage - Average voltage
 * @param {string} maxVoltage - Maximum voltage
 * @param {string} minVoltage - Minimum voltage
 * @param {number} measurementCount - Number of measurements
 */
const StatItem = ({ 
  label,
  avgVoltage,
  maxVoltage,
  minVoltage,
  measurementCount = 0,
}) => {
  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.header}>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>
        {measurementCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {measurementCount} ölçüm
            </Text>
          </View>
        )}
      </View>
      
      {/* Stats Row */}
      <View style={styles.statsRow}>
        {/* Average */}
        <View style={styles.statItem}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primary.light }]}>
            <Lightning size={isSmallDevice ? 14 : 16} color={colors.primary.main} weight="fill" />
          </View>
          <View style={styles.statContent}>
            <Text style={styles.statLabel}>Ortalama</Text>
            <Text style={[styles.statValue, { color: colors.primary.main }]}>
              {avgVoltage}V
            </Text>
          </View>
        </View>
        
        {/* Max */}
        <View style={styles.statItem}>
          <View style={[styles.iconCircle, { backgroundColor: colors.success.light }]}>
            <TrendUp size={isSmallDevice ? 14 : 16} color={colors.success.main} weight="fill" />
          </View>
          <View style={styles.statContent}>
            <Text style={styles.statLabel}>Maks</Text>
            <Text style={[styles.statValue, { color: colors.success.main }]}>
              {maxVoltage}V
            </Text>
          </View>
        </View>
        
        {/* Min */}
        <View style={styles.statItem}>
          <View style={[styles.iconCircle, { backgroundColor: colors.warning.light }]}>
            <TrendDown size={isSmallDevice ? 14 : 16} color={colors.warning.main} weight="fill" />
          </View>
          <View style={styles.statContent}>
            <Text style={styles.statLabel}>Min</Text>
            <Text style={[styles.statValue, { color: colors.warning.main }]}>
              {minVoltage}V
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: isSmallDevice ? spacing.md : spacing.cardPadding,
    marginBottom: spacing.itemGap,
    ...shadows.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  label: {
    fontSize: isSmallDevice ? typography.fontSize.md : typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    flex: 1,
  },
  badge: {
    backgroundColor: colors.primary.light,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.sm,
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary.main,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  statItem: {
    flex: 1,
    flexDirection: isSmallDevice ? 'column' : 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  iconCircle: {
    width: isSmallDevice ? 28 : 32,
    height: isSmallDevice ? 28 : 32,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statContent: {
    alignItems: isSmallDevice ? 'center' : 'flex-start',
  },
  statLabel: {
    fontSize: typography.fontSize.xxs,
    color: colors.neutral.textSecondary,
  },
  statValue: {
    fontSize: isSmallDevice ? typography.fontSize.sm : typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    marginTop: spacing.xxs,
  },
});

export default memo(StatItem);
