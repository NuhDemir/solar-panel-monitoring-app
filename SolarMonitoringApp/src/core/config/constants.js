/**
 * Application Constants - Single source of truth
 */

// API Configuration
// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://10.169.25.71:8000',
  TIMEOUT: 15000,
};

// Device Configuration
export const DEVICE_CONFIG = {
  DEFAULT_DEVICE_ID: 'ESP001',  // Must match backend ingest format
};

// Refresh Intervals (in milliseconds)
// Aligned with backend ESP_POLL_INTERVAL_SECONDS=4
export const REFRESH_INTERVALS = {
  REALTIME: 4000,      // 4 seconds - synced with backend
  STATS: 30000,        // 30 seconds
  WEATHER: 120000,     // 2 minutes  
  HEALTH: 15000,       // 15 seconds
  SUGGESTIONS: 60000,  // 1 minute
};

// Thresholds
export const THRESHOLDS = {
  HIGH_EFFICIENCY: 80,
  MEDIUM_EFFICIENCY: 50,
  LOW_EFFICIENCY: 20,
  NIGHT_VOLTAGE: 0.5,
  HIGH_VOLTAGE: 15,
  CLOUDY_CLOUD_COVER: 70,
};

// Status Types
export const STATUS = {
  NORMAL: 'normal',
  WARNING: 'warning',
  CRITICAL: 'critical',
  NIGHT: 'night',
  UNKNOWN: 'unknown',
};

// Period Types for Stats
export const PERIODS = {
  HOURLY: 'hourly',
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  YEARLY: 'yearly',
};

export const PERIOD_OPTIONS = [
  { key: PERIODS.HOURLY, label: 'Saatlik' },
  { key: PERIODS.DAILY, label: 'Günlük' },
  { key: PERIODS.WEEKLY, label: 'Haftalık' },
  { key: PERIODS.MONTHLY, label: 'Aylık' },
];
