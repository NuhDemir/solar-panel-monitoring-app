/**
 * ViewSelector - Toggle between hourly and daily view
 * Atomic Design: Molecule
 */

import React, { memo, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Clock, Calendar } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

const VIEW_OPTIONS = [
  { key: 'hourly', label: 'Saatlik', Icon: Clock },
  { key: 'daily', label: 'Günlük', Icon: Calendar },
];

/**
 * ViewSelector component
 */
const ViewSelector = ({ selected, onSelect }) => {
  const handlePress = useCallback((key) => {
    if (key !== selected) {
      onSelect(key);
    }
  }, [selected, onSelect]);

  return (
    <View style={styles.container}>
      {VIEW_OPTIONS.map((option) => {
        const isActive = option.key === selected;
        const Icon = option.Icon;
        
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.button, isActive && styles.buttonActive]}
            onPress={() => handlePress(option.key)}
            activeOpacity={0.7}
          >
            <Icon 
              size={isSmallDevice ? 16 : 18} 
              color={isActive ? colors.neutral.white : colors.neutral.textSecondary}
              weight={isActive ? 'fill' : 'regular'}
            />
            <Text style={[styles.text, isActive && styles.textActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.md,
    padding: spacing.xxs,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  buttonActive: {
    backgroundColor: colors.primary.main,
  },
  text: {
    fontSize: isSmallDevice ? typography.fontSize.sm : typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.textSecondary,
  },
  textActive: {
    color: colors.neutral.white,
  },
});

export default memo(ViewSelector);
