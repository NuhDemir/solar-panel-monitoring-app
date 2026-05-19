/**
 * ForecastInput - Input control for hours/days count
 * Atomic Design: Molecule
 * 
 * Features:
 * - Number input with validation
 * - Min/Max limits display
 * - Submit button
 */

import React, { memo, useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { MagnifyingGlass, Warning } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

/**
 * ForecastInput component
 * @param {string} label - Input label
 * @param {string} value - Current input value
 * @param {Function} onChangeText - Text change handler
 * @param {Function} onSubmit - Submit handler
 * @param {string} placeholder - Input placeholder
 * @param {string} unit - Unit label (saat, gün)
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 */
const ForecastInput = ({ 
  label, 
  value, 
  onChangeText, 
  onSubmit, 
  placeholder = '12',
  unit = 'saat',
  min = 1,
  max = 168,
}) => {
  const [isInvalid, setIsInvalid] = useState(false);
  
  const handleChange = useCallback((text) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, '');
    onChangeText(numericText);
    
    // Validate
    const parsed = parseInt(numericText, 10);
    if (numericText === '' || isNaN(parsed)) {
      setIsInvalid(false);
    } else if (parsed < min || parsed > max) {
      setIsInvalid(true);
    } else {
      setIsInvalid(false);
    }
  }, [onChangeText, min, max]);

  const handleSubmit = useCallback(() => {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= min && parsed <= max) {
      setIsInvalid(false);
      onSubmit();
    } else {
      setIsInvalid(true);
    }
  }, [value, min, max, onSubmit]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      
      <View style={styles.inputRow}>
        <View style={[styles.inputWrapper, isInvalid && styles.inputInvalid]}>
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={handleChange}
            keyboardType="number-pad"
            placeholder={placeholder}
            placeholderTextColor={colors.neutral.disabled}
            maxLength={3}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />
          <Text style={styles.unit}>{unit}</Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.submitButton, isInvalid && styles.submitButtonDisabled]} 
          onPress={handleSubmit}
          activeOpacity={0.7}
          disabled={isInvalid}
        >
          <MagnifyingGlass size={18} color={colors.neutral.white} weight="bold" />
          <Text style={styles.submitText}>Tahmin Et</Text>
        </TouchableOpacity>
      </View>
      
      {/* Validation hint */}
      {isInvalid && (
        <View style={styles.errorRow}>
          <Warning size={12} color={colors.error.main} />
          <Text style={styles.errorText}>
            Değer {min} ile {max} arasında olmalı
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.sm,
  },
  inputInvalid: {
    borderColor: colors.error.main,
    backgroundColor: colors.error.light,
  },
  input: {
    paddingVertical: isSmallDevice ? spacing.sm : spacing.md,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    minWidth: 50,
    textAlign: 'center',
  },
  unit: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginLeft: spacing.xs,
  },
  submitButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primary.main,
    paddingVertical: isSmallDevice ? spacing.sm : spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  submitButtonDisabled: {
    backgroundColor: colors.neutral.disabled,
  },
  submitText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.white,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  errorText: {
    fontSize: typography.fontSize.xs,
    color: colors.error.main,
  },
});

export default memo(ForecastInput);
