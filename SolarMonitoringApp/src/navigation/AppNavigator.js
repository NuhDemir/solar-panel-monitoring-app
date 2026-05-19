/**
 * AppNavigator - Modern Animated Bottom Tab Navigation
 * Features:
 * - Custom animated tab bar with floating design
 * - Scale and opacity animations on tab press
 * - Glassmorphism-inspired styling
 * - Active indicator with smooth transitions
 */

import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated,
  Dimensions,
  Platform
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
  House, 
  ChartBar, 
  Lightbulb, 
  Gear,
  CalendarBlank,
  Brain
} from 'phosphor-react-native';

// Import screens from feature modules
import { 
  DashboardScreen, 
  StatsScreen, 
  SuggestionsScreen, 
  AiHubScreen,
  SettingsScreen,
  ForecastScreen,
  FinanceScreen
} from '../features';

// Import theme
import { colors, spacing, borderRadius, shadows } from '../core/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Tab configuration
const TAB_CONFIG = [
  { name: 'Dashboard', label: 'Ana Sayfa', Icon: House },
  { name: 'Stats', label: 'İstatistik', Icon: ChartBar },
  { name: 'Forecast', label: 'Tahmin', Icon: CalendarBlank },
  { name: 'AiHub', label: 'AI Hub', Icon: Brain },
  { name: 'Settings', label: 'Ayarlar', Icon: Gear },
];

/**
 * Animated Tab Bar Button
 */
const AnimatedTabButton = ({ 
  Icon, 
  label, 
  isFocused, 
  onPress, 
  onLongPress,
  accessibilityLabel 
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(isFocused ? 1 : 0.6)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: isFocused ? 1.1 : 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: isFocused ? 1 : 0.6,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(translateYAnim, {
        toValue: isFocused ? -4 : 0,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isFocused]);

  const handlePress = () => {
    // Quick bounce animation on press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: isFocused ? 1.1 : 1,
        friction: 4,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      onLongPress={onLongPress}
      style={styles.tabButton}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ selected: isFocused }}
      activeOpacity={0.8}
    >
      <Animated.View 
        style={[
          styles.tabContent,
          {
            transform: [
              { scale: scaleAnim },
              { translateY: translateYAnim },
            ],
            opacity: opacityAnim,
          },
        ]}
      >
        {/* Active Background Indicator */}
        {isFocused && (
          <View style={styles.activeIndicator} />
        )}
        
        {/* Icon */}
        <Icon 
          size={24} 
          weight={isFocused ? 'fill' : 'regular'} 
          color={isFocused ? colors.primary.main : colors.neutral.textSecondary}
        />
        
        {/* Label */}
        <Text 
          style={[
            styles.tabLabel,
            isFocused && styles.tabLabelActive,
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

/**
 * Custom Animated Tab Bar
 */
const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const config = TAB_CONFIG[index];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <AnimatedTabButton
              key={route.key}
              Icon={config.Icon}
              label={config.label}
              isFocused={isFocused}
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityLabel={options.tabBarAccessibilityLabel}
            />
          );
        })}
      </View>
    </View>
  );
};

/**
 * Main Tab Navigator
 */
const MainTabs = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Forecast" component={ForecastScreen} />
      <Tab.Screen name="AiHub" component={AiHubScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

/**
 * Root App Navigator
 */
const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="Suggestions" component={SuggestionsScreen} />
      <Stack.Screen name="Finance" component={FinanceScreen} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.md,
    paddingBottom: Platform.OS === 'ios' ? spacing.xl : spacing.md,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    ...shadows.lg,
    // Glassmorphism effect
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  activeIndicator: {
    position: 'absolute',
    top: -2,
    left: '50%',
    marginLeft: -3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary.main,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.neutral.textSecondary,
    marginTop: spacing.xxs,
  },
  tabLabelActive: {
    color: colors.primary.main,
    fontWeight: '700',
  },
});

export default AppNavigator;