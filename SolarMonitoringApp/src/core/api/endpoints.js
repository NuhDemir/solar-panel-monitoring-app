/**
 * API Endpoints - Centralized endpoint definitions
 * Single Responsibility: URL management only
 */

export const ENDPOINTS = {
  // Analytics
  REALTIME: (deviceId) => `/api/v1/analytics/realtime/${deviceId}`,
  HOURLY: (deviceId) => `/api/v1/analytics/hourly/${deviceId}`,
  DAILY: (deviceId) => `/api/v1/analytics/daily/${deviceId}`,
  WEEKLY: (deviceId) => `/api/v1/analytics/weekly/${deviceId}`,
  MONTHLY: (deviceId) => `/api/v1/analytics/monthly/${deviceId}`,
  YEARLY: (deviceId) => `/api/v1/analytics/yearly/${deviceId}`,
  MONTHLY_DAYS: (deviceId) => `/api/v1/analytics/monthly-days/${deviceId}`,
  YEARLY_DAYS: (deviceId) => `/api/v1/analytics/yearly-days/${deviceId}`,
  COMPARE: (deviceId) => `/api/v1/analytics/compare/${deviceId}`,
  
  // Forecast (with optional hours/days query params)
  WEATHER: '/api/v1/forecast/weather',
  HOURLY_FORECAST: (deviceId, hours = 24) => `/api/v1/forecast/hourly/${deviceId}?hours=${hours}`,
  DAILY_FORECAST: (deviceId, days = 7) => `/api/v1/forecast/daily/${deviceId}?days=${days}`,
  EXPECTED: (deviceId) => `/api/v1/forecast/expected/${deviceId}`,
  
  // Alerts
  ALERTS: (deviceId) => `/api/v1/alerts/${deviceId}`,
  ALERT_HISTORY: (deviceId) => `/api/v1/alerts/history/${deviceId}`,
  ACKNOWLEDGE_ALERT: (deviceId, alertId) => `/api/v1/alerts/${deviceId}/${alertId}/acknowledge`,
  
  // AI
  AI_RECOMMENDATION: (deviceId) => `/api/v1/ai/recommendation/${deviceId}`,
  AI_CHAT: '/api/v1/ai/chat',
  
  // Health
  HEALTH: '/api/v1/health',
};
