/**
 * EcoImpactCard - Environmental Impact Visualization
 * Displays CO2 savings and tree equivalent
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { 
  Leaf, 
  Tree, 
  GlobeHemisphereWest, 
  Plant 
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const ICONS = {
  Seedling: Leaf,
  Plant: Plant,
  Tree: Tree,
  GlobeHemisphereWest: GlobeHemisphereWest
};

const EcoImpactCard = ({ impactData, loading }) => {
  if (loading || !impactData) return null;

  const { trees, co2, message, percentageOfTree } = impactData;
  const Icon = ICONS[message.icon] || Leaf;

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        {/* Icon Section */}
        <View style={styles.iconBox}>
          <Icon size={32} color={colors.success.main} weight="fill" />
        </View>

        {/* Text Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{message.title}</Text>
          <Text style={styles.description}>
            Bugün doğa için <Text style={styles.highlight}>{trees} ağaç</Text> dikmiş kadar katkı ({co2} kg CO₂) sağladınız.
          </Text>
        </View>
      </View>

      {/* Progress Bar (Tree Goal) */}
      <View style={styles.progressSection}>
        <View style={styles.progressLabelRow}>
          <Text style={styles.progressLabel}>1 Ağaç Hedefi</Text>
          <Text style={styles.progressValue}>%{percentageOfTree}</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View 
            style={[
              styles.progressBarFill, 
              { width: `${percentageOfTree}%` }
            ]} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.cardPadding,
    marginTop: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.success.light,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.circle,
    backgroundColor: colors.success.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.success.dark,
    marginBottom: 4,
  },
  description: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    lineHeight: 18,
  },
  highlight: {
    fontWeight: 'bold',
    color: colors.success.main,
  },
  progressSection: {
    marginTop: spacing.md,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  progressLabel: {
    fontSize: 10,
    color: colors.neutral.textSecondary,
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.success.main,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: colors.neutral.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.success.main,
    borderRadius: 4,
  },
});

export default memo(EcoImpactCard);
