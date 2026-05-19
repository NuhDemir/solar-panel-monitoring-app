/**
 * Alert Service - Manage system alerts
 * Single Responsibility: Fetching and acknowledging alerts
 */

import { apiClient, ENDPOINTS } from '../core/api';

/**
 * Get active alerts for a device
 * @param {string} deviceId 
 * @returns {Promise<{data: Array, error: string|null}>}
 */
export const getActiveAlerts = async (deviceId) => {
  try {
    const response = await apiClient.get(ENDPOINTS.ALERTS(deviceId));
    return { data: response.active_alerts || [], error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
};

/**
 * Acknowledge an alert
 * @param {string} deviceId 
 * @param {string} alertId 
 * @returns {Promise<{success: boolean, error: string|null}>}
 */
export const acknowledgeAlert = async (deviceId, alertId) => {
  try {
    await apiClient.post(ENDPOINTS.ACKNOWLEDGE_ALERT(deviceId, alertId));
    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
