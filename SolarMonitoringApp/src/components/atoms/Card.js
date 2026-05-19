/**
 * Card - Container component with shadow
 * Atomic Design: Atom
 */

import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../../core/theme';

/**
 * Card component
 * @param {'sm'|'md'|'lg'} padding
 * @param {'sm'|'md'|'lg'|'none'} shadow
 * @param {string} backgroundColor
 */
const Card = ({ 
  children,
  padding = 'md',
  shadow = 'sm',
  backgroundColor = colors.neutral.surface,
  style,
  ...props 
}) => {
  const paddingValue = paddingSizes[padding] || paddingSizes.md;
  const shadowStyle = shadowStyles[shadow] || shadowStyles.sm;

  return (
    <View
      style={[
        styles.base,
        { padding: paddingValue, backgroundColor },
        shadowStyle,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.lg,
  },
});

const paddingSizes = {
  sm: spacing.sm,
  md: spacing.cardPadding,
  lg: spacing.xxl,
};

const shadowStyles = {
  none: shadows.none,
  sm: shadows.sm,
  md: shadows.md,
  lg: shadows.lg,
};

export default memo(Card);
