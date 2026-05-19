/**
 * QuickAccessMenu - Animated Collapsible Top Bar Menu
 * Provides quick access to secondary features like Suggestions and Finance.
 */

import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Animated, 
  StyleSheet, 
  Dimensions,
  Easing
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { 
  List, 
  X, 
  Lightbulb, 
  CurrencyCircleDollar, 
  CaretDown,
  TrendUp
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../core/theme';

const MENU_ITEMS = [
  {
    id: 'finance',
    label: 'Finans',
    subtitle: 'ROI & Kazanç',
    icon: CurrencyCircleDollar,
    route: 'Finance',
    color: colors.success.main,
  },
  {
    id: 'suggestions',
    label: 'Öneriler',
    subtitle: 'Sistem Tavsiyeleri',
    icon: Lightbulb,
    route: 'Suggestions',
    color: colors.warning.main,
  },
];

const QuickAccessMenu = () => {
  const navigation = useNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    const toValue = isOpen ? 0 : 1;
    
    Animated.spring(animation, {
      toValue,
      useNativeDriver: true,
      friction: 6,
      tension: 50,
    }).start();

    setIsOpen(!isOpen);
  };

  const handleNavigate = (route) => {
    toggleMenu();
    setTimeout(() => {
        navigation.navigate(route);
    }, 300);
  };

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 0], // Slide down from top
  });

  const opacity = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.wrapper}>
      {/* Menu Container (Absolute Overlay) */}
      <Animated.View 
        style={[
          styles.menuContainer,
          { 
            transform: [{ translateY }],
            opacity
          }
        ]}
      >
         <View style={styles.menuContent}>
            {MENU_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={() => handleNavigate(item.route)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                  <item.icon size={24} color={item.color} weight="fill" />
                </View>
                <View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
              </TouchableOpacity>
            ))}
         </View>
      </Animated.View>

      {/* Toggle Button */}
      <TouchableOpacity 
        onPress={toggleMenu} 
        activeOpacity={0.8}
        style={styles.toggleButton}
      >
        <Animated.View style={{ transform: [{ rotate }] }}>
           {isOpen ? (
             <X size={20} color={colors.neutral.white} weight="bold" />
           ) : (
             <CaretDown size={20} color={colors.neutral.white} weight="bold" />
           )}
        </Animated.View>
        <Text style={styles.toggleText}>Menü</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    zIndex: 100,
    position: 'absolute',
    top: 50, // Align right below header or inside it? User asked for "bar above".
    // Actually, to make it integrate well, let's position it specifically relative to where it's placed.
    // If placed in header right side, local positioning is better.
    // But for a "bar", maybe center top?
    // Let's assume it replaces the icons in the header.
    // So no absolute position here, controlled by parent? 
    // Wait, animations need absolute usually to overflow.
    // Let's make the wrapper relative and the menu absolute.
    alignItems: 'flex-end',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary.main,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.round,
    gap: 6,
    ...shadows.sm,
  },
  toggleText: {
    color: colors.neutral.white,
    fontWeight: '600',
    fontSize: typography.fontSize.xs,
  },
  menuContainer: {
    position: 'absolute',
    top: 45, // Below the button
    right: 0,
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    width: 200,
    ...shadows.lg,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  menuContent: {
    gap: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.xs,
    gap: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.neutral.background,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
    color: colors.neutral.text,
  },
  menuSubtitle: {
    fontSize: 10,
    color: colors.neutral.textSecondary,
  },
});

export default QuickAccessMenu;
