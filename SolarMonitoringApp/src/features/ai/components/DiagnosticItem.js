/**
 * Diagnostic Item Component
 * Renders a single health check item
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CheckCircle, Warning } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

export const DiagnosticItem = ({ label, status, message }) => {
  const isHealthy = status === 'healthy';
  const color = isHealthy ? colors.success.main : colors.warning.main;
  const Icon = isHealthy ? CheckCircle : Warning;

  return (
    <View style={[styles.diagnosticItem, { borderLeftColor: color }]}>
      <Icon size={24} color={color} weight="fill" />
      <View style={styles.diagContent}>
        <Text style={styles.diagTitle}>{label}</Text>
        <Text style={[styles.diagStatus, { color: isHealthy ? colors.neutral.textSecondary : color }]}>
          {message}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  diagnosticItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    ...shadows.sm,
  },
  diagContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  diagTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  diagStatus: {
    fontSize: 12,
    marginTop: 2,
    lineHeight: 16,
  },
});
