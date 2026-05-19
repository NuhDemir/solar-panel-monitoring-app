/**
 * LoadingSpinner - Centered loading indicator
 * Atomic Design: Molecule
 */

import React, { memo } from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../core/theme';

/**
 * LoadingSpinner component
 * @param {string} message - Optional loading message
 * @param {'small'|'large'} size - Indicator size
 * @param {string} color - Indicator color
 */
const LoadingSpinner = ({ 
  message,
  size = 'large',
  color = colors.primary.main,
  fullScreen = false,
}) => {
  return (
    <View style={[styles.container, fullScreen && styles.fullScreen]}>
      <ActivityIndicator size={size} color={color} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullScreen: {
    flex: 1,
  },
  message: {
    marginTop: spacing.lg,
    fontSize: typography.fontSize.md,
    color: colors.neutral.textSecondary,
    textAlign: 'center',
  },
});

export default memo(LoadingSpinner);
