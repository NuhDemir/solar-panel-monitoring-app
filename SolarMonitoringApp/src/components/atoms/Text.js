/**
 * Text - Base text component with theme styling
 * Atomic Design: Atom
 */

import React, { memo } from 'react';
import { Text as RNText, StyleSheet } from 'react-native';
import { colors, textStyles } from '../../core/theme';

/**
 * Text component with preset variants
 * @param {'h1'|'h2'|'h3'|'body'|'bodyLarge'|'bodySmall'|'label'|'caption'|'stat'|'statLarge'} variant
 * @param {string} color - Color name or value
 * @param {boolean} secondary - Use secondary text color
 * @param {Object} style - Additional styles
 */
const Text = ({ 
  children, 
  variant = 'body', 
  color,
  secondary = false,
  style,
  ...props 
}) => {
  const variantStyle = textStyles[variant] || textStyles.body;
  const textColor = color || (secondary ? colors.neutral.textSecondary : colors.neutral.text);
  
  return (
    <RNText 
      style={[
        variantStyle,
        { color: textColor },
        style
      ]} 
      {...props}
    >
      {children}
    </RNText>
  );
};

export default memo(Text);
