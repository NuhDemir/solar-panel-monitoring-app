/**
 * AI Service - Gemini AI recommendation operations
 * Single Responsibility: AI-powered recommendations
 */

import { apiClient, ENDPOINTS } from '../core/api';

/**
 * Get AI recommendation for a device
 * @param {string} deviceId - Device identifier
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const getAIRecommendation = async (deviceId) => {
  try {
    const response = await apiClient.get(ENDPOINTS.AI_RECOMMENDATION(deviceId));
    
    if (response.success && response.recommendation) {
      return {
        data: {
          recommendation: response.recommendation,
          timestamp: response.timestamp,
        },
        error: null,
      };
    }
    
    return {
      data: null,
      error: response.error || 'AI önerisi alınamadı',
    };
  } catch (error) {
    return {
      data: null,
      error: error.message,
    };
  }
};

/**
 * Chat with SolarGPT
 * @param {string} deviceId - Device identifier
 * @param {string} message - User message
 * @returns {Promise<{data: Object|null, error: string|null}>}
 */
export const chatWithSolarGPT = async (deviceId, message) => {
  try {
    const response = await apiClient.post(ENDPOINTS.AI_CHAT, {
      device_id: deviceId,
      message: message
    });
    
    if (response.success && response.response) {
      return {
        data: {
          response: response.response,
          timestamp: response.timestamp,
        },
        error: null,
      };
    }
    
    return {
      data: null,
      error: response.error || 'AI yanıt veremedi',
    };
  } catch (error) {
    return {
      data: null,
      error: error.message,
    };
  }
};
