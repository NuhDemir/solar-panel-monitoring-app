/**
 * Weather Service - Weather data operations
 * Single Responsibility: Weather data fetching from /api/v1/forecast/weather
 * 
 * API Response Format (Turkish):
 * - durum: status
 * - anlik_hava: current weather
 * - saatlik_tahmin: hourly forecast array
 * - gunluk_tahmin: daily forecast array
 */

import { apiClient, ENDPOINTS } from '../core/api';

/**
 * Get weather data from API
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const getWeather = async () => {
  try {
    const response = await apiClient.get(ENDPOINTS.WEATHER);
    return {
      data: normalizeWeatherData(response),
      error: null,
    };
  } catch (error) {
    console.log('[WeatherService] Error:', error.message);
    return {
      data: null,
      error: error.message,
    };
  }
};

/**
 * Get full weather forecast data (for forecast screen)
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const getWeatherForecast = async () => {
  try {
    const response = await apiClient.get(ENDPOINTS.WEATHER);
    return {
      data: normalizeFullWeatherForecast(response),
      error: null,
    };
  } catch (error) {
    console.log('[WeatherService] Forecast Error:', error.message);
    return {
      data: null,
      error: error.message,
    };
  }
};

/**
 * Normalize current weather data for Dashboard WeatherCard
 */
const normalizeWeatherData = (response) => {
  if (!response || response.durum !== 'basarili') {
    return null;
  }

  const current = response.anlik_hava || {};
  const conditionObj = getWeatherCondition(current.bulutluluk_yuzdesi ?? 0);
  
  return {
    temperature: current.sicaklik_celsius ?? 0,
    humidity: current.nem_yuzdesi ?? 0,
    cloudCover: current.bulutluluk_yuzdesi ?? 0,
    windSpeed: current.ruzgar_hizi_kmh ?? 0,
    sunFactor: current.gunes_faktoru ?? 0,
    precipitation: current.yagis_mm ?? 0,
    timestamp: current.zaman || null,
    condition: conditionObj.label,
    conditionIcon: conditionObj.icon,
    conditionEmoji: conditionObj.emoji,
    location: response.konum ? {
      latitude: response.konum.enlem,
      longitude: response.konum.boylam,
    } : null,
  };
};

/**
 * Normalize full weather forecast for Forecast screen
 */
const normalizeFullWeatherForecast = (response) => {
  if (!response || response.durum !== 'basarili') {
    return null;
  }

  const current = response.anlik_hava || {};
  const hourlyRaw = response.saatlik_tahmin || [];
  const dailyRaw = response.gunluk_tahmin || [];
  
  const currentCondition = getWeatherCondition(current.bulutluluk_yuzdesi ?? 0);

  return {
    // Current weather
    current: {
      temperature: current.sicaklik_celsius ?? 0,
      humidity: current.nem_yuzdesi ?? 0,
      cloudCover: current.bulutluluk_yuzdesi ?? 0,
      windSpeed: current.ruzgar_hizi_kmh ?? 0,
      sunFactor: current.gunes_faktoru ?? 0,
      precipitation: current.yagis_mm ?? 0,
      condition: currentCondition.label,
      conditionIcon: currentCondition.icon,
      conditionEmoji: currentCondition.emoji,
    },
    
    // Hourly forecast
    hourly: hourlyRaw.map((item, index) => {
      const hourlyCondition = getWeatherCondition(item.bulutluluk_yuzdesi ?? 0);
      return {
        id: `hourly-${index}`,
        timestamp: item.zaman,
        formattedTime: formatTime(item.zaman),
        temperature: item.sicaklik_celsius ?? 0,
        humidity: item.nem_yuzdesi ?? 0,
        cloudCover: item.bulutluluk_yuzdesi ?? 0,
        windSpeed: item.ruzgar_hizi_kmh ?? 0,
        precipitationChance: item.yagis_olasiligi_yuzdesi ?? 0,
        uvIndex: item.uv_indeksi ?? 0,
        condition: hourlyCondition.label,
        conditionEmoji: hourlyCondition.emoji,
        // Calculate expected voltage factor based on cloud cover and UV
        sunFactor: calculateSunFactor(item.bulutluluk_yuzdesi ?? 0, item.uv_indeksi ?? 0),
      };
    }),
    
    // Daily forecast
    daily: dailyRaw.map((item, index) => ({
      id: `daily-${index}`,
      date: item.tarih,
      dayName: getDayName(item.tarih),
      formattedDate: formatDate(item.tarih),
      temperatureMax: item.maksimum_sicaklik ?? 0,
      temperatureMin: item.minimum_sicaklik ?? 0,
      sunrise: item.gun_dogumu,
      sunset: item.gun_batimi,
      uvIndexMax: item.maksimum_uv_indeksi ?? 0,
      precipitationTotal: item.toplam_yagis_mm ?? 0,
      precipitationChanceMax: item.maksimum_yagis_olasiligi ?? 0,
      sunlightHours: item.guneslenme_suresi_saat ?? 0,
      condition: getConditionFromPrecipitation(
        item.maksimum_yagis_olasiligi ?? 0, 
        item.guneslenme_suresi_saat ?? 0
      ),
      conditionEmoji: getConditionEmojiFromData(item),
    })),
    
    // Metadata
    fetchedAt: response.alinan_zaman,
    location: response.konum,
  };
};

/**
 * Get weather condition from cloud cover
 * @param {number} cloudCover - Cloud cover percentage (0-100)
 * @returns {Object} Condition object with label, icon, emoji
 */
const getWeatherCondition = (cloudCover) => {
  const cover = cloudCover ?? 0;
  
  if (cover > 80) return { label: 'Bulutlu', icon: 'cloud', emoji: '☁️' };
  if (cover > 50) return { label: 'Çok Bulutlu', icon: 'cloud', emoji: '🌥️' };
  if (cover > 30) return { label: 'Parçalı Bulutlu', icon: 'cloudSun', emoji: '⛅' };
  if (cover > 10) return { label: 'Az Bulutlu', icon: 'cloudSun', emoji: '🌤️' };
  return { label: 'Güneşli', icon: 'sun', emoji: '☀️' };
};

/**
 * Get weather emoji from cloud cover
 */
const getWeatherEmoji = (cloudCover) => {
  if (cloudCover > 80) return '☁️';
  if (cloudCover > 50) return '🌥️';
  if (cloudCover > 30) return '⛅';
  if (cloudCover > 10) return '🌤️';
  return '☀️';
};

/**
 * Get condition from precipitation and sunlight
 */
const getConditionFromPrecipitation = (precipChance, sunlightHours) => {
  if (precipChance > 70) return 'Yağışlı';
  if (precipChance > 40) return 'Yağış İhtimali';
  if (sunlightHours > 6) return 'Güneşli';
  if (sunlightHours > 3) return 'Parçalı Bulutlu';
  return 'Bulutlu';
};

/**
 * Get condition emoji from daily data
 */
const getConditionEmojiFromData = (item) => {
  if ((item.maksimum_yagis_olasiligi ?? 0) > 70) return '🌧️';
  if ((item.maksimum_yagis_olasiligi ?? 0) > 40) return '🌦️';
  if ((item.guneslenme_suresi_saat ?? 0) > 6) return '☀️';
  if ((item.guneslenme_suresi_saat ?? 0) > 3) return '⛅';
  return '☁️';
};

/**
 * Calculate sun factor from cloud cover and UV index
 */
const calculateSunFactor = (cloudCover, uvIndex) => {
  const cloudFactor = 1 - (cloudCover / 100);
  const uvFactor = Math.min(uvIndex / 10, 1);
  return (cloudFactor * 0.7 + uvFactor * 0.3);
};

/**
 * Format time from ISO string
 */
const formatTime = (isoString) => {
  if (!isoString) return '--:--';
  try {
    const date = new Date(isoString);
    return `${String(date.getHours()).padStart(2, '0')}:00`;
  } catch {
    return '--:--';
  }
};

/**
 * Format date to short format
 */
const formatDate = (isoString) => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  } catch {
    return '';
  }
};

/**
 * Get day name from date
 */
const getDayName = (isoString) => {
  if (!isoString) return '';
  try {
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const date = new Date(isoString);
    
    // Check if today or tomorrow
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return 'Bugün';
    if (date.toDateString() === tomorrow.toDateString()) return 'Yarın';
    
    return days[date.getDay()];
  } catch {
    return '';
  }
};

/**
 * Get weather condition from WMO weather code (for backward compatibility)
 * @param {number} weatherCode - WMO weather code
 * @returns {Object} Condition info with label and icon
 */
export const getWeatherConditionFromCode = (weatherCode) => {
  const code = weatherCode || 0;
  
  // WMO Weather interpretation codes
  if (code === 0) return { label: 'Açık', icon: 'sun', emoji: '☀️' };
  if (code <= 3) return { label: 'Parçalı Bulutlu', icon: 'cloudSun', emoji: '⛅' };
  if (code <= 49) return { label: 'Sisli', icon: 'cloud', emoji: '🌫️' };
  if (code <= 59) return { label: 'Çisenti', icon: 'cloudRain', emoji: '🌧️' };
  if (code <= 69) return { label: 'Yağmurlu', icon: 'cloudRain', emoji: '🌧️' };
  if (code <= 79) return { label: 'Karlı', icon: 'cloud', emoji: '❄️' };
  if (code <= 99) return { label: 'Fırtınalı', icon: 'cloudRain', emoji: '⛈️' };
  
  return { label: 'Bilinmiyor', icon: 'cloud', emoji: '☁️' };
};

// Export getWeatherCondition (getWeather and getWeatherForecast are already exported above)
export { getWeatherCondition };

// Default export
export default {
  getWeather,
  getWeatherForecast,
  getWeatherCondition,
  getWeatherConditionFromCode,
};
