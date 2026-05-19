/**
 * SummaryCard - Responsive summary metric card
 * Atomic Design: Molecule
 * 
 * Features:
 * - Responsive sizing based on screen width
 * - Flexible grid layout
 * - Premium shadow and border styling
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

// Calculate card width for 3-column grid with gaps
const CARD_GAP = spacing.itemGap;
const CONTAINER_PADDING = isSmallDevice ? spacing.md : spacing.screenPadding;
const CARD_WIDTH = (SCREEN_WIDTH - (CONTAINER_PADDING * 2) - (CARD_GAP * 2)) / 3;

/**
 * SummaryCard component
 * @param {string} label - Card label
 * @param {number} value - Numeric value
 * @param {string} unit - Value unit (V, %, etc)
 * @param {string} color - Value color
 * @param {React.ReactNode} icon - Icon component
 */
const SummaryCard = ({ 
  label, 
  value = 0, 
  unit = 'V', 
  color = colors.primary.main,
  icon 
}) => {
  const formattedValue = typeof value === 'number' ? value.toFixed(1) : value;
  
  return (
    <View style={styles.container}>
      {/* Icon with background */}
      <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
        {icon}
      </View>
      
      {/* Value */}
      <View style={styles.valueContainer}>
        <Text style={[styles.value, { color }]} numberOfLines={1} adjustsFontSizeToFit>
          {formattedValue}
        </Text>
        <Text style={[styles.unit, { color }]}>{unit}</Text>
      </View>
      
      {/* Label */}
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: CARD_WIDTH,
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: isSmallDevice ? spacing.sm : spacing.cardPadding,
    alignItems: 'center',
    justifyContent: 'center',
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
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.xs,
  },
  value: {
    fontSize: isSmallDevice ? typography.fontSize.lg : typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
  },
  unit: {
    fontSize: isSmallDevice ? typography.fontSize.xs : typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    marginLeft: 2,
  },
  label: {
    fontSize: isSmallDevice ? typography.fontSize.xxs : typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});

export default memo(SummaryCard);
