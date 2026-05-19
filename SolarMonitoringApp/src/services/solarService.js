/**
 * Solar Service - All solar panel related API operations
 * Single Responsibility: Data fetching and normalization for solar panel
 */

import { apiClient, ENDPOINTS } from '../core/api';

/**
 * Get realtime panel status
 * @param {string} deviceId - Device identifier
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const getRealtimeStatus = async (deviceId) => {
  try {
    const response = await apiClient.get(ENDPOINTS.REALTIME(deviceId));
    return {
      data: response.panel || null,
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
 * Get expected voltage for current conditions
 * @param {string} deviceId - Device identifier
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const getExpectedVoltage = async (deviceId) => {
  try {
    const response = await apiClient.get(ENDPOINTS.EXPECTED(deviceId));
    return {
      data: {
        expectedVoltage: response.expected_voltage,
        confidence: response.confidence,
        weatherFactor: response.weather_factor,
      },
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
 * Normalize panel status for UI consumption
 * @param {Object} panelData - Raw panel data from API
 * @returns {Object} Normalized panel data
 */
export const normalizePanelData = (panelData) => {
  if (!panelData) return null;
  
  return {
    deviceId: panelData.device_id,
    lastMeasurement: panelData.last_measurement,
    currentVoltage: panelData.current_voltage || 0,
    expectedVoltage: panelData.expected_voltage || 0,
    efficiencyPercentage: panelData.efficiency_percentage || 0,
    status: panelData.status || 'unknown',
    alerts: panelData.alerts || [],
  };
};

/**
 * Calculate efficiency status color
 * @param {number} efficiency - Efficiency percentage
 * @returns {'success'|'warning'|'error'|'neutral'}
 */
export const getEfficiencyStatus = (efficiency) => {
  if (efficiency >= 80) return 'success';
  if (efficiency >= 50) return 'warning';
  if (efficiency > 0) return 'error';
  return 'neutral';
};
