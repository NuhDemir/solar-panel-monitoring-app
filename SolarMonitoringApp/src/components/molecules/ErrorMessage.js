/**
 * ErrorMessage - Error display component
 * Atomic Design: Molecule
 */

import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Warning } from 'phosphor-react-native';
import { colors, spacing, borderRadius, typography } from '../../core/theme';

/**
 * ErrorMessage component
 * @param {string} message - Error message
 * @param {Function} onRetry - Optional retry handler
 * @param {string} retryText - Retry button text
 */
const ErrorMessage = ({ 
  message,
  onRetry,
  retryText = 'Tekrar Dene',
}) => {
  return (
    <View style={styles.container}>
      <Warning color={colors.error.main} size={24} weight="fill" />
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>{retryText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.error.light,
    padding: spacing.cardPadding,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.error.main,
  },
  message: {
    flex: 1,
    color: colors.error.main,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
  },
  button: {
    backgroundColor: colors.error.main,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  buttonText: {
    color: colors.neutral.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default memo(ErrorMessage);
