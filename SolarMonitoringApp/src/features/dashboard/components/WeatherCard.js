/**
 * WeatherCard Component - Displays current weather for Bartın
 * Uses React Native's built-in Animated API
 */

import React, { memo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { 
  Sun, 
  Cloud, 
  CloudSun, 
  CloudRain, 
  CloudSnow, 
  CloudLightning,
  Drop,
  Wind,
  Thermometer
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows } from '../../../core/theme';
import { typography } from '../../../core/theme/typography';

/**
 * Animated Weather Icon Component using React Native Animated API
 */
const AnimatedWeatherIcon = ({ iconName, size = 32, color = colors.warning.main }) => {
  const rotation = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  // Map icon name to component
  const icons = {
    'sun': Sun,
    'cloud': Cloud,
    'cloud-sun': CloudSun,
    'cloud-rain': CloudRain,
    'cloud-snow': CloudSnow,
    'cloud-lightning': CloudLightning,
  };
  const IconComponent = icons[iconName] || Cloud;

  useEffect(() => {
    // Sun rotation animation
    if (iconName === 'sun') {
      Animated.loop(
        Animated.timing(rotation, {
          toValue: 1,
          duration: 8000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    }
    // Cloud floating animation
    else if (iconName === 'cloud' || iconName === 'cloud-sun') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(translateX, {
            toValue: 5,
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: -5,
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
    // Rain/Snow bounce animation
    else if (iconName === 'cloud-rain' || iconName === 'cloud-snow') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.05,
            duration: 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 0.95,
            duration: 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [iconName, rotation, translateX, scale]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const animatedStyle = {
    transform: [
      { rotate: iconName === 'sun' ? spin : '0deg' },
      { translateX: translateX },
      { scale: scale },
    ],
  };

  return (
    <Animated.View style={animatedStyle}>
      <IconComponent size={size} color={color} weight="fill" />
    </Animated.View>
  );
};

/**
 * Get weather icon based on WMO weather code
 */
const getWeatherIcon = (weatherCode) => {
  if (weatherCode === 0 || weatherCode === 1) return 'sun';
  if (weatherCode === 2) return 'cloud-sun';
  if (weatherCode === 3) return 'cloud';
  if (weatherCode >= 51 && weatherCode <= 67) return 'cloud-rain';
  if (weatherCode >= 71 && weatherCode <= 77) return 'cloud-snow';
  if (weatherCode >= 80 && weatherCode <= 82) return 'cloud-rain';
  if (weatherCode >= 95 && weatherCode <= 99) return 'cloud-lightning';
  return 'cloud';
};

/**
 * Get weather description based on WMO weather code
 */
const getWeatherDescription = (weatherCode) => {
  const descriptions = {
    0: 'Açık',
    1: 'Çoğunlukla Açık',
    2: 'Parçalı Bulutlu',
    3: 'Kapalı',
    45: 'Sisli',
    48: 'Yoğun Sis',
    51: 'Hafif Çisenti',
    53: 'Orta Çisenti',
    55: 'Yoğun Çisenti',
    61: 'Hafif Yağmur',
    63: 'Orta Yağmur',
    65: 'Yoğun Yağmur',
    71: 'Hafif Kar',
    73: 'Orta Kar',
    75: 'Yoğun Kar',
    80: 'Sağanak Yağış',
    81: 'Orta Sağanak',
    82: 'Şiddetli Sağanak',
    95: 'Gök Gürültülü Fırtına',
    96: 'Dolu ile Fırtına',
    99: 'Şiddetli Fırtına',
  };
  return descriptions[weatherCode] || 'Bilinmiyor';
};

/**
 * WeatherCard Component
 */
const WeatherCard = ({ weatherData }) => {
  if (!weatherData) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Cloud size={24} color={colors.neutral.disabled} weight="fill" />
          <Text style={styles.title}>Hava Durumu</Text>
        </View>
        <Text style={styles.noDataText}>Veri yüklenemedi</Text>
      </View>
    );
  }

  const { 
    temperature, 
    weatherCode, 
    humidity, 
    windSpeed,
    location
  } = weatherData;

  // Handle location - can be string or object with lat/lon
  const locationText = typeof location === 'string' 
    ? location 
    : 'Bartın, TR';

  const iconName = getWeatherIcon(weatherCode);
  const description = getWeatherDescription(weatherCode);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.locationRow}>
          <Text style={styles.location}>{locationText}</Text>
        </View>
        <Text style={styles.description}>{description}</Text>
      </View>

      {/* Main Weather Display */}
      <View style={styles.mainDisplay}>
        <AnimatedWeatherIcon iconName={iconName} size={64} color={colors.warning.main} />
        <View style={styles.tempContainer}>
          <Text style={styles.temperature}>{Math.round(temperature)}°</Text>
          <Text style={styles.unit}>C</Text>
        </View>
      </View>

      {/* Weather Details */}
      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Drop size={18} color={colors.primary.main} weight="fill" />
          <Text style={styles.detailValue}>{humidity}%</Text>
          <Text style={styles.detailLabel}>Nem</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailItem}>
          <Wind size={18} color={colors.success.main} weight="fill" />
          <Text style={styles.detailValue}>{windSpeed}</Text>
          <Text style={styles.detailLabel}>km/s</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailItem}>
          <Thermometer size={18} color={colors.error.main} weight="fill" />
          <Text style={styles.detailValue}>{Math.round(temperature)}°</Text>
          <Text style={styles.detailLabel}>Sıcaklık</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  header: {
    marginBottom: spacing.md,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  location: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.neutral.textSecondary,
  },
  description: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neutral.text,
  },
  mainDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.xl,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  temperature: {
    fontSize: 56,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    lineHeight: 64,
  },
  unit: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.medium,
    color: colors.neutral.textSecondary,
    marginTop: spacing.sm,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: colors.neutral.background,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    marginTop: spacing.xs,
  },
  detailLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.textSecondary,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: colors.neutral.border,
  },
  noDataText: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.disabled,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.neutral.textSecondary,
    marginLeft: spacing.sm,
  },
});

export default memo(WeatherCard);
