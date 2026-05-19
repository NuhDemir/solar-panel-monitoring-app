/**
 * API Client - Centralized Axios instance with interceptors
 * Single Responsibility: HTTP communication only
 */

import axios from 'axios';
import axiosRetry from 'axios-retry';
import { API_CONFIG } from '../config/constants';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Resilience Strategy: Exponential Backoff
// "If at first you don't succeed, wait a bit and try again."
axiosRetry(apiClient, { 
  retries: 3, // Try 3 times before failing
  retryDelay: (retryCount) => {
    // 1st: 1000ms, 2nd: 2000ms, 3rd: 4000ms
    const delay = axiosRetry.exponentialDelay(retryCount);
    console.log(`[API] Retry attempt #${retryCount} waiting ${delay}ms`);
    return delay;
  },
  retryCondition: (error) => {
    // Retry on Network Error OR Server Error (5xx)
    // Don't retry on Client Error (4xx e.g., 401 Unauthorized, 404 Not Found)
    return axiosRetry.isNetworkOrIdempotentRequestError(error) || (error.response?.status >= 500);
  }
});

// Request interceptor - add auth, logging, etc.
apiClient.interceptors.request.use(
  (config) => {
    // Log request in development
    if (__DEV__) {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor - normalize responses, handle errors
apiClient.interceptors.response.use(
  (response) => {
    // Log success in development
    if (__DEV__) {
      console.log(`[API] Response: ${response.status} ${response.config.url}`);
    }
    return response.data; // Return data directly
  },
  (error) => {
    // Normalize error
    const normalizedError = {
      message: error.response?.data?.message || error.message || 'Bağlantı hatası',
      status: error.response?.status || 500,
      code: error.code || 'UNKNOWN',
    };
    
    console.error('[API Error]', normalizedError);
    return Promise.reject(normalizedError);
  }
);

export { apiClient };
