/**
 * Formatters - Utility functions for formatting data
 */

/**
 * Format voltage value
 * @param {number} voltage - Voltage value
 * @param {number} decimals - Decimal places
 * @returns {string} Formatted voltage string
 */
export const formatVoltage = (voltage, decimals = 2) => {
  if (typeof voltage !== 'number' || isNaN(voltage)) return '0.00V';
  return `${voltage.toFixed(decimals)}V`;
};

/**
 * Format percentage
 * @param {number} value - Percentage value
 * @param {number} decimals - Decimal places
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 0) => {
  if (typeof value !== 'number' || isNaN(value)) return '0%';
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format temperature
 * @param {number} temp - Temperature value
 * @param {number} decimals - Decimal places
 * @returns {string} Formatted temperature string
 */
export const formatTemperature = (temp, decimals = 1) => {
  if (typeof temp !== 'number' || isNaN(temp)) return '0°C';
  return `${temp.toFixed(decimals)}°C`;
};

/**
 * Format date to locale string
 * @param {Date|string} date - Date to format
 * @param {Object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date string
 */
export const formatDate = (date, options = {}) => {
  if (!date) return '--';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  
  return dateObj.toLocaleDateString('tr-TR', { ...defaultOptions, ...options });
};

/**
 * Format time to locale string
 * @param {Date|string} date - Date to format
 * @returns {string} Formatted time string
 */
export const formatTime = (date) => {
  if (!date) return '--';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Format relative time (e.g., "5 dakika önce")
 * @param {Date|string} date - Date to format
 * @returns {string} Relative time string
 */
export const formatRelativeTime = (date) => {
  if (!date) return '--';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now - dateObj;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'Az önce';
  if (diffMins < 60) return `${diffMins} dakika önce`;
  if (diffHours < 24) return `${diffHours} saat önce`;
  return `${diffDays} gün önce`;
};

/**
 * Format uptime seconds to readable string
 * @param {number} seconds - Uptime in seconds
 * @returns {string} Formatted uptime
 */
export const formatUptime = (seconds) => {
  if (!seconds || seconds < 0) return '--';
  
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (days > 0) return `${days}g ${hours}s`;
  if (hours > 0) return `${hours}s ${minutes}d`;
  return `${minutes} dakika`;
};
