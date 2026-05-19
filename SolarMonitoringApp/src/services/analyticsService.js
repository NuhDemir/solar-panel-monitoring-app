/**
 * Analytics Service - Statistics and analytics API operations
 * Single Responsibility: Statistical data fetching for all periods
 */

import { apiClient, ENDPOINTS } from '../core/api';

/**
 * Get hourly statistics
 * @param {string} deviceId - Device identifier
 * @param {Object} params - Query parameters
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getHourlyStats = async (deviceId, params = {}) => {
  try {
    const response = await apiClient.get(ENDPOINTS.HOURLY(deviceId), { params });
    const stats = response.stats?.hourly_stats || [];
    return { data: normalizeStats(stats, 'hourly'), error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

/**
 * Get daily statistics
 * @param {string} deviceId - Device identifier
 * @param {Object} params - Query parameters
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getDailyStats = async (deviceId, params = {}) => {
  try {
    const response = await apiClient.get(ENDPOINTS.DAILY(deviceId), { params });
    const stats = response.stats?.daily_stats || [];
    return { data: normalizeStats(stats, 'daily'), error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

/**
 * Get weekly statistics
 * @param {string} deviceId - Device identifier
 * @param {Object} params - Query parameters
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getWeeklyStats = async (deviceId, params = {}) => {
  try {
    const response = await apiClient.get(ENDPOINTS.WEEKLY(deviceId), { params });
    const stats = response.stats?.weekly_stats || [];
    return { data: normalizeStats(stats, 'weekly'), error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

/**
 * Get monthly statistics
 * @param {string} deviceId - Device identifier
 * @param {Object} params - Query parameters
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getMonthlyStats = async (deviceId, params = {}) => {
  try {
    const response = await apiClient.get(ENDPOINTS.MONTHLY(deviceId), { params });
    const stats = response.stats?.monthly_stats || [];
    return { data: normalizeStats(stats, 'monthly'), error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

/**
 * Get yearly statistics
 * @param {string} deviceId - Device identifier
 * @param {Object} params - Query parameters
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getYearlyStats = async (deviceId, params = {}) => {
  try {
    const response = await apiClient.get(ENDPOINTS.YEARLY(deviceId), { params });
    const stats = response.stats?.yearly_stats || [];
    return { data: normalizeStats(stats, 'yearly'), error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};
/**
 * Get stats by period type
 * @param {string} deviceId - Device identifier
 * @param {'hourly'|'daily'|'weekly'|'monthly'|'yearly'} period - Period type
 * @param {Object} params - Query parameters
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getStatsByPeriod = async (deviceId, period, params = {}) => {
  const handlers = {
    hourly: getHourlyStats,
    daily: getDailyStats,
    weekly: getWeeklyStats,
    monthly: getMonthlyStats,
    yearly: getYearlyStats,
  };
  
  const handler = handlers[period];
  if (!handler) {
    return { data: [], error: `Invalid period: ${period}` };
  }
  
  return handler(deviceId, params);
};

/**
 * Normalize statistics data for UI
 * @param {Array} stats - Raw stats array
 * @param {string} period - Period type
 * @returns {Array} Normalized stats
 */
const normalizeStats = (stats, period) => {
  return stats.map((stat, index) => ({
    id: `${period}-${index}`,
    avgVoltage: stat.avg_voltage || 0,
    maxVoltage: stat.max_voltage || 0,
    minVoltage: stat.min_voltage || 0,
    avgPower: stat.avg_power_watts || 0,
    energyWh: stat.energy_wh || 0,
    measurementCount: stat.measurement_count || 0,
    // Period-specific fields
    hour: stat.hour,
    day: stat.day,
    month: stat.month,
    year: stat.year,
    weekNumber: stat.week_number,
    date: stat.date || stat.hour_start,
  }));
};

/**
 * Calculate summary from stats array
 * @param {Array} stats - Normalized stats array
 * @returns {Object} Summary object
 */
export const calculateSummary = (stats) => {
  if (!stats || stats.length === 0) {
    return { max: 0, min: 0, avg: 0, count: 0 };
  }
  
  const voltages = stats.map(s => s.avgVoltage).filter(v => v > 0);
  const maxVoltages = stats.map(s => s.maxVoltage).filter(v => v > 0);
  const minVoltages = stats.map(s => s.minVoltage).filter(v => v > 0);
  
  return {
    max: maxVoltages.length > 0 ? Math.max(...maxVoltages) : 0,
    min: minVoltages.length > 0 ? Math.min(...minVoltages) : 0,
    avg: voltages.length > 0 
      ? voltages.reduce((a, b) => a + b, 0) / voltages.length 
      : 0,
    count: stats.length,
  };
};
