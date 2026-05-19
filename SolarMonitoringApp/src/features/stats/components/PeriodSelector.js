/**
 * PeriodSelector - Responsive tab-style period selection
 * Atomic Design: Molecule
 * 
 * Features:
 * - Responsive button sizing
 * - Horizontal scroll for small devices
 * - Active state animation
 */

import React, { memo, useCallback } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Dimensions 
} from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

/**
 * PeriodSelector component
 * @param {Array} options - Array of { key, label } options
 * @param {string} selected - Currently selected key
 * @param {Function} onSelect - Callback when selection changes
 */
const PeriodSelector = ({ options = [], selected, onSelect }) => {
  const handlePress = useCallback((key) => {
    if (key !== selected) {
      onSelect(key);
    }
  }, [selected, onSelect]);

  // For many options or small devices, use horizontal scroll
  const useScroll = options.length > 4 || isSmallDevice;

  const renderButtons = () => (
    options.map((option) => {
      const isActive = option.key === selected;
      
      return (
        <TouchableOpacity
          key={option.key}
          style={[
            styles.button, 
            isActive && styles.buttonActive,
            !useScroll && styles.buttonFlex,
          ]}
          onPress={() => handlePress(option.key)}
          activeOpacity={0.7}
        >
          <Text 
            style={[
              styles.text, 
              isActive && styles.textActive
            ]}
            numberOfLines={1}
          >
            {option.label}
          </Text>
        </TouchableOpacity>
      );
    })
  );

  if (useScroll) {
    return (
      <View style={styles.wrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {renderButtons()}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {renderButtons()}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.lg,
  },
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  scrollContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  button: {
    minWidth: isSmallDevice ? 70 : 80,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutral.surface,
    ...shadows.sm,
  },
  buttonFlex: {
    flex: 1,
  },
  buttonActive: {
    backgroundColor: colors.primary.main,
    ...shadows.md,
  },
  text: {
    fontSize: isSmallDevice ? typography.fontSize.xs : typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.textSecondary,
  },
  textActive: {
    color: colors.neutral.white,
  },
});

export default memo(PeriodSelector);
