/**
 * Button - Themed button component
 * Atomic Design: Atom
 */

import React, { memo, useCallback } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../core/theme';

/**
 * Button component
 * @param {'primary'|'secondary'|'outline'|'ghost'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} loading
 * @param {boolean} disabled
 * @param {Function} onPress
 */
const Button = ({ 
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onPress,
  style,
  textStyle,
  icon,
  ...props 
}) => {
  const handlePress = useCallback(() => {
    if (!disabled && !loading && onPress) {
      onPress();
    }
  }, [disabled, loading, onPress]);

  const variantStyles = styles[variant] || styles.primary;
  const sizeStyles = sizes[size] || sizes.md;
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        variantStyles.container,
        sizeStyles.container,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variantStyles.text.color} 
        />
      ) : (
        <>
          {icon}
          <Text style={[
            styles.text,
            variantStyles.text,
            sizeStyles.text,
            textStyle,
          ]}>
            {children}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    ...shadows.sm,
  },
  text: {
    fontWeight: typography.fontWeight.semibold,
  },
  primary: {
    container: {
      backgroundColor: colors.primary.main,
    },
    text: {
      color: colors.neutral.white,
    },
  },
  secondary: {
    container: {
      backgroundColor: colors.primary.light,
    },
    text: {
      color: colors.primary.main,
    },
  },
  outline: {
    container: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: colors.primary.main,
    },
    text: {
      color: colors.primary.main,
    },
  },
  ghost: {
    container: {
      backgroundColor: 'transparent',
      shadowOpacity: 0,
      elevation: 0,
    },
    text: {
      color: colors.primary.main,
    },
  },
  disabled: {
    opacity: 0.5,
  },
});

const sizes = StyleSheet.create({
  sm: {
    container: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: borderRadius.sm,
    },
    text: {
      fontSize: typography.fontSize.sm,
    },
  },
  md: {
    container: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: borderRadius.md,
    },
    text: {
      fontSize: typography.fontSize.md,
    },
  },
  lg: {
    container: {
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xxl,
      borderRadius: borderRadius.lg,
    },
    text: {
      fontSize: typography.fontSize.lg,
    },
  },
});

export default memo(Button);
