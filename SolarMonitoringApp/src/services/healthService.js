/**
 * Health Service - System health operations
 * Single Responsibility: System health monitoring
 */

import { apiClient, ENDPOINTS } from '../core/api';

/**
 * Get system health status
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const getHealthStatus = async () => {
  try {
    const response = await apiClient.get(ENDPOINTS.HEALTH);
    return {
      data: normalizeHealth(response.health),
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: error.message,
    };
  }
};

/**
 * Normalize health data for UI
 * @param {Object} health - Raw health data
 * @returns {Object} Normalized health data
 */
const normalizeHealth = (health) => {
  if (!health) return null;
  
  return {
    status: health.status || 'unknown',
    mongodbConnected: health.mongodb_connected || false,
    weatherApiAvailable: health.weather_api_available || false,
    schedulerRunning: health.scheduler_running || false,
    activeDevices: health.active_devices || 0,
    lastMeasurementAt: health.last_measurement_at,
    uptimeSeconds: health.uptime_seconds || 0,
  };
};

/**
 * Format uptime seconds to readable string
 * @param {number} seconds - Uptime in seconds
 * @returns {string} Formatted uptime
 */
export const formatUptime = (seconds) => {
  if (!seconds) return '--';
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}s ${minutes}d`;
  }
  return `${minutes} dakika`;
};
