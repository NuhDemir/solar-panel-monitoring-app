/**
 * Feature Card Component
 * Represents a clickable feature block in the AI Hub
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ArrowRight } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

export const FeatureCard = ({ title, description, icon: Icon, color, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.cardHeader}>
      <View style={[styles.iconBox, { backgroundColor: `${color}20` }]}>
        <Icon size={24} color={color} weight="fill" />
      </View>
    </View>
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDesc}>{description}</Text>
    <View style={styles.actionRow}>
      <Text style={[styles.actionText, { color }]}>Analiz Et</Text>
      <ArrowRight size={14} color={color} weight="bold" />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
    flex: 1,
    // Note: Width handling is usually done by parent grid or flex
    borderWidth: 1,
    borderColor: colors.neutral.border,
    minHeight: 160,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: colors.neutral.textSecondary,
    lineHeight: 16,
  },
  actionRow: {
    marginTop: 'auto', // Pushes to bottom
    paddingTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  actionText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.primary.main,
    marginRight: 4,
  },
});
