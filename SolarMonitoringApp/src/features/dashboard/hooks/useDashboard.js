/**
 * useDashboard - Dashboard business logic hook
 * Single Responsibility: All Dashboard data fetching, state management, and business rules
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { getRealtimeStatus, normalizePanelData, getEfficiencyStatus } from '../../../services/solarService';
import { getWeather } from '../../../services/weatherService';
import { getActiveAlerts } from '../../../services/alertService';
import { useSmartPolling } from '../../../hooks/useInterval';
import { DEVICE_CONFIG, REFRESH_INTERVALS, STATUS } from '../../../core/config';

/**
 * Dashboard hook - manages all dashboard state and data
 * @param {string} deviceId - Device identifier (optional, uses default)
 * @returns {Object} Dashboard state and handlers
 */
export const useDashboard = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  // State
  const [panelData, setPanelData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  /**
   * Fetch all dashboard data
   */
  const fetchData = useCallback(async () => {
    try {
      setError(null);
      
      // Fetch panel, weather, and alerts in parallel
      const [panelResult, weatherResult, alertsResult] = await Promise.all([
        getRealtimeStatus(deviceId),
        getWeather(),
        getActiveAlerts(deviceId),
      ]);
      
      // Handle panel data
      if (panelResult.data) {
        setPanelData(normalizePanelData(panelResult.data));
      } else if (panelResult.error) {
        setError(panelResult.error);
      }
      
      // Handle weather data
      if (weatherResult.data) {
        setWeatherData(weatherResult.data);
      }

      // Handle alerts
      if (alertsResult.data) {
        setAlerts(alertsResult.data);
      }
      
      setLastUpdated(new Date());
      
    } catch (err) {
      setError(err.message || 'Veri alınamadı');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [deviceId]);

  /**
   * Initial fetch on mount
   */
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /**
   * Auto-refresh with smart polling (pauses when app is backgrounded)
   */
  useSmartPolling(fetchData, REFRESH_INTERVALS.REALTIME, !loading, {
    refetchOnForeground: true,
  });

  /**
   * Manual refresh handler
   */
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData();
  }, [fetchData]);

  /**
   * Computed status information
   */
  const statusInfo = useMemo(() => {
    if (!panelData) {
      return {
        status: STATUS.UNKNOWN,
        label: 'Veri bekleniyor...',
        color: 'neutral',
      };
    }

    const { status, efficiencyPercentage } = panelData;
    
    switch (status) {
      case STATUS.NIGHT:
        return {
          status,
          label: 'Gece Modu',
          color: 'neutral',
          icon: 'moon',
        };
      case STATUS.NORMAL:
        return {
          status,
          label: `Sistem Aktif - %${efficiencyPercentage.toFixed(0)}`,
          color: 'success',
          icon: 'check-circle',
        };
      case STATUS.WARNING:
        return {
          status,
          label: `Uyarı - %${efficiencyPercentage.toFixed(0)}`,
          color: 'warning',
          icon: 'warning',
        };
      case STATUS.CRITICAL:
        return {
          status,
          label: `Kritik - %${efficiencyPercentage.toFixed(0)}`,
          color: 'error',
          icon: 'x-circle',
        };
      default:
        return {
          status: STATUS.UNKNOWN,
          label: 'Durum belirleniyor...',
          color: 'neutral',
          icon: 'info',
        };
    }
  }, [panelData]);

  /**
   * Computed weather information
   */
  const weatherInfo = useMemo(() => {
    if (!weatherData) {
      return {
        label: 'Hava durumu yükleniyor...',
        icon: 'cloud',
        temperature: null,
        cloudCover: null,
      };
    }

    // Use pre-computed condition from weatherData
    return {
      label: `${weatherData.condition || 'Bilinmiyor'} - ${weatherData.temperature?.toFixed(1)}°C`,
      icon: weatherData.conditionIcon || 'cloud',
      emoji: weatherData.conditionEmoji || '☁️',
      temperature: weatherData.temperature,
      cloudCover: weatherData.cloudCover,
      humidity: weatherData.humidity,
      windSpeed: weatherData.windSpeed,
      sunFactor: weatherData.sunFactor,
    };
  }, [weatherData]);

  /**
   * Efficiency status for UI styling
   */
  const efficiencyStatus = useMemo(() => {
    if (!panelData) return 'neutral';
    return getEfficiencyStatus(panelData.efficiencyPercentage);
  }, [panelData]);

  return {
    // Data
    panelData,
    weatherData,
    alerts,
    
    // Computed
    statusInfo,
    weatherInfo,
    efficiencyStatus,
    
    // State
    loading,
    refreshing,
    error,
    lastUpdated,
    
    // Actions
    onRefresh,
    refetch: fetchData,
  };
};

export default useDashboard;
