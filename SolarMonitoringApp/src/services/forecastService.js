/**
 * Forecast Service - Voltage Forecast Data Operations
 * Single Responsibility: Fetching voltage forecasts from backend
 * 
 * Endpoints used:
 * - HOURLY_FORECAST: /api/v1/forecast/hourly/{deviceId}?hours={hours}
 * - DAILY_FORECAST: /api/v1/forecast/daily/{deviceId}?days={days}
 */

import { apiClient, ENDPOINTS } from '../core/api';
import { DEVICE_CONFIG } from '../core/config';

// Validation limits
export const FORECAST_LIMITS = {
  HOURLY: {
    MIN: 1,
    MAX: 168, // 7 days * 24 hours
    DEFAULT: 12,
  },
  DAILY: {
    MIN: 1,
    MAX: 14, // Maximum 2 weeks
    DEFAULT: 7,
  },
};

/**
 * Get hourly voltage forecast from backend
 * @param {string} deviceId - Device identifier
 * @param {number} hours - Number of hours to forecast (1-168)
 * @returns {Promise<{data: Array|null, error: string|null}>}
 */
export const getHourlyVoltageForecast = async (
  deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID, 
  hours = FORECAST_LIMITS.HOURLY.DEFAULT
) => {
  try {
    // Validate hours within limits
    const validHours = Math.max(
      FORECAST_LIMITS.HOURLY.MIN, 
      Math.min(FORECAST_LIMITS.HOURLY.MAX, hours)
    );
    
    const response = await apiClient.get(ENDPOINTS.HOURLY_FORECAST(deviceId, validHours));
    
    // Check for successful response
    if (response.status !== 'success') {
      return {
        data: null,
        error: response.message || 'Saatlik tahmin alınamadı',
      };
    }
    
    return {
      data: normalizeHourlyForecast(response),
      error: null,
    };
  } catch (error) {
    console.log('[ForecastService] Hourly Error:', error.message);
    return {
      data: null,
      error: error.message,
    };
  }
};

/**
 * Get daily voltage forecast from backend
 * @param {string} deviceId - Device identifier
 * @param {number} days - Number of days to forecast (1-30)
 * @returns {Promise<{data: Array|null, error: string|null}>}
 */
export const getDailyVoltageForecast = async (
  deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID, 
  days = FORECAST_LIMITS.DAILY.DEFAULT
) => {
  try {
    // Validate days within limits
    const validDays = Math.max(
      FORECAST_LIMITS.DAILY.MIN, 
      Math.min(FORECAST_LIMITS.DAILY.MAX, days)
    );
    
    const response = await apiClient.get(ENDPOINTS.DAILY_FORECAST(deviceId, validDays));
    
    // Check for successful response
    if (response.status !== 'success') {
      return {
        data: null,
        error: response.message || 'Günlük tahmin alınamadı',
      };
    }
    
    return {
      data: normalizeDailyForecast(response),
      error: null,
    };
  } catch (error) {
    console.log('[ForecastService] Daily Error:', error.message);
    return {
      data: null,
      error: error.message,
    };
  }
};

/**
 * Normalize hourly forecast data from API response
 * 
 * API Response Format:
 * {
 *   "hourly_forecast": [
 *     { "hour": "21:00", "expected_voltage": 6.03, "confidence": 0.95, "weather_factor": 0.2 }
 *   ]
 * }
 */
const normalizeHourlyForecast = (response) => {
  const forecasts = response.hourly_forecast || [];
  const generatedAt = response.forecast_generated_at || new Date().toISOString();
  
  return {
    deviceId: response.device_id,
    generatedAt,
    timestamp: response.timestamp,
    forecasts: forecasts.map((item, index) => ({
      id: `hourly-${index}`,
      hour: item.hour || `${index}:00`,
      formattedTime: item.hour || `${String(index).padStart(2, '0')}:00`,
      expectedVoltage: item.expected_voltage ?? 0,
      confidence: item.confidence ?? 0.9,
      weatherFactor: item.weather_factor ?? 0,
      // Derived values
      confidencePercent: Math.round((item.confidence ?? 0.9) * 100),
      weatherFactorPercent: Math.round((item.weather_factor ?? 0) * 100),
    })),
  };
};

/**
 * Normalize daily forecast data from API response
 * 
 * API Response Format:
 * {
 *   "daily_forecast": [
 *     { "day": 1, "peak_voltage": 3.08, "avg_voltage": 1.05, "production_hours": 14, "avg_weather_factor": 0.29 }
 *   ]
 * }
 */
const normalizeDailyForecast = (response) => {
  const forecasts = response.daily_forecast || [];
  const generatedAt = response.forecast_generated_at || new Date().toISOString();
  const today = new Date();
  
  return {
    deviceId: response.device_id,
    generatedAt,
    forecasts: forecasts.map((item, index) => {
      const forecastDate = new Date(today);
      forecastDate.setDate(today.getDate() + (item.day || index));
      
      return {
        id: `daily-${index}`,
        day: item.day || index + 1,
        date: forecastDate.toISOString().split('T')[0],
        dayName: getDayName(forecastDate),
        formattedDate: formatDate(forecastDate),
        peakVoltage: item.peak_voltage ?? 0,
        avgVoltage: item.avg_voltage ?? 0,
        productionHours: item.production_hours ?? 0,
        weatherFactor: item.avg_weather_factor ?? 0,
        weatherFactorPercent: Math.round((item.avg_weather_factor ?? 0) * 100),
      };
    }),
  };
};

/**
 * Get day name from date
 */
const getDayName = (date) => {
  const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (date.toDateString() === today.toDateString()) return 'Bugün';
  if (date.toDateString() === tomorrow.toDateString()) return 'Yarın';
  
  return days[date.getDay()];
};

/**
 * Format date to short format
 */
const formatDate = (date) => {
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
};

export default {
  getHourlyVoltageForecast,
  getDailyVoltageForecast,
  FORECAST_LIMITS,
};
