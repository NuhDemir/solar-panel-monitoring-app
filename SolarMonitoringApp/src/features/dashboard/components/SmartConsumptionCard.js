/**
 * SmartConsumptionCard - UI for Efficient Energy Usage Advice
 * Displays optimal usage time and recommended appliances
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { 
  Clock, 
  Lightning, 
  Lightbulb,
  Info 
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const SmartConsumptionCard = ({ bestWindow, recommendation, loading }) => {
  if (loading || !bestWindow || !recommendation) return null; // Don't show if loading or no data

  const { title, description, appliances, color: colorKey } = recommendation;
  const themeColor = colors[colorKey]?.main || colors.primary.main;
  const bgColor = colors[colorKey]?.light || colors.primary.light;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={[styles.iconBox, { backgroundColor: bgColor }]}>
          <Lightning size={20} color={themeColor} weight="fill" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.timeRow}>
            <Clock size={14} color={colors.neutral.textSecondary} />
            <Text style={styles.timeText}>
              En Verimli Saatler: {bestWindow.startTime} - {bestWindow.endTime}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.description}>{description}</Text>

      {/* Recommended Appliances Pill List */}
      <View style={styles.applianceContainer}>
        {appliances.map((item, index) => (
          <View key={index} style={styles.pill}>
            <Text style={styles.pillText}>{item.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    marginBottom: spacing.md,
    ...shadows.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.success.main, // Default accent
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.circle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  timeText: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  description: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  applianceContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  pill: {
    backgroundColor: colors.neutral.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  pillText: {
    fontSize: 11,
    color: colors.neutral.text,
    fontWeight: typography.fontWeight.medium,
  },
});

export default memo(SmartConsumptionCard);
