/**
 * ForecastCard - Displays voltage forecast items
 * Atomic Design: Molecule
 * 
 * Data from /api/v1/forecast/hourly and /api/v1/forecast/daily
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { 
  Lightning,
  Clock,
  Sun,
  TrendUp,
  ChartLine
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

/**
 * Get color based on weather factor (0-1)
 */
const getWeatherFactorColor = (factor) => {
  if (factor > 0.7) return colors.success.main;
  if (factor > 0.4) return colors.warning.main;
  return colors.neutral.textSecondary;
};

/**
 * HourlyForecastCard component
 * Displays hourly voltage forecast
 */
export const HourlyForecastCard = memo(({ 
  formattedTime, 
  expectedVoltage, 
  confidence,
  confidencePercent,
  weatherFactor,
  weatherFactorPercent,
}) => {
  const weatherColor = getWeatherFactorColor(weatherFactor);
  
  return (
    <View style={styles.hourlyCard}>
      {/* Time */}
      <View style={styles.timeContainer}>
        <Clock size={12} color={colors.neutral.textSecondary} />
        <Text style={styles.timeText}>{formattedTime}</Text>
      </View>
      
      {/* Expected Voltage - Main */}
      <View style={styles.voltageContainer}>
        <Lightning size={16} color={colors.primary.main} weight="fill" />
        <Text style={styles.voltageValue}>{expectedVoltage.toFixed(2)}</Text>
        <Text style={styles.voltageUnit}>V</Text>
      </View>
      
      {/* Weather Factor */}
      <View style={[styles.factorBadge, { backgroundColor: `${weatherColor}20` }]}>
        <Sun size={10} color={weatherColor} weight="fill" />
        <Text style={[styles.factorText, { color: weatherColor }]}>
          {weatherFactorPercent}%
        </Text>
      </View>
      
      {/* Confidence */}
      <View style={styles.confidenceRow}>
        <Text style={styles.confidenceText}>{confidencePercent}%</Text>
      </View>
    </View>
  );
});

/**
 * DailyForecastCard component
 * Displays daily voltage forecast
 */
export const DailyForecastCard = memo(({ 
  dayName, 
  formattedDate,
  peakVoltage,
  avgVoltage,
  productionHours,
  weatherFactor,
  weatherFactorPercent,
}) => {
  const weatherColor = getWeatherFactorColor(weatherFactor);
  
  return (
    <View style={styles.dailyCard}>
      {/* Day Info */}
      <View style={styles.dayInfo}>
        <Text style={styles.dayName}>{dayName}</Text>
        <Text style={styles.dateText}>{formattedDate}</Text>
      </View>
      
      {/* Peak Voltage */}
      <View style={styles.peakContainer}>
        <TrendUp size={16} color={colors.success.main} weight="bold" />
        <View style={styles.peakValues}>
          <Text style={styles.peakValue}>{peakVoltage.toFixed(2)}V</Text>
          <Text style={styles.peakLabel}>Maks</Text>
        </View>
      </View>
      
      {/* Average Voltage */}
      <View style={styles.avgContainer}>
        <ChartLine size={16} color={colors.primary.main} weight="bold" />
        <View style={styles.avgValues}>
          <Text style={styles.avgValue}>{avgVoltage.toFixed(2)}V</Text>
          <Text style={styles.avgLabel}>Ort</Text>
        </View>
      </View>
      
      {/* Production Hours */}
      <View style={styles.hoursContainer}>
        <Sun size={14} color={colors.warning.main} weight="fill" />
        <Text style={styles.hoursValue}>{productionHours}s</Text>
      </View>
      
      {/* Weather Factor */}
      <View style={[styles.dailyFactorBadge, { backgroundColor: `${weatherColor}20` }]}>
        <Text style={[styles.dailyFactorText, { color: weatherColor }]}>
          {weatherFactorPercent}%
        </Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  // Hourly Card
  hourlyCard: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: isSmallDevice ? spacing.sm : spacing.md,
    alignItems: 'center',
    minWidth: isSmallDevice ? 80 : 90,
    marginRight: spacing.sm,
    ...shadows.sm,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    marginBottom: spacing.xs,
  },
  timeText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.text,
  },
  voltageContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
    marginVertical: spacing.sm,
  },
  voltageValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary.main,
  },
  voltageUnit: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary.main,
  },
  factorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginTop: spacing.xs,
  },
  factorText: {
    fontSize: 9,
    fontWeight: typography.fontWeight.semibold,
  },
  confidenceRow: {
    marginTop: spacing.xs,
  },
  confidenceText: {
    fontSize: 8,
    color: colors.neutral.textSecondary,
  },
  
  // Daily Card
  dailyCard: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.itemGap,
    ...shadows.sm,
  },
  dayInfo: {
    width: isSmallDevice ? 55 : 65,
  },
  dayName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  dateText: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    marginTop: spacing.xxs,
  },
  peakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  peakValues: {
    alignItems: 'flex-start',
  },
  peakValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.success.main,
  },
  peakLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
  },
  avgContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  avgValues: {
    alignItems: 'flex-start',
  },
  avgValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary.main,
  },
  avgLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
  },
  hoursContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    backgroundColor: colors.warning.light,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  hoursValue: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.warning.main,
  },
  dailyFactorBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginLeft: spacing.sm,
    minWidth: 40,
    alignItems: 'center',
  },
  dailyFactorText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default { HourlyForecastCard, DailyForecastCard };
