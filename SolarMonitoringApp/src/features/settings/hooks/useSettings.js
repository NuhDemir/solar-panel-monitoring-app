/**
 * useSettings - Settings business logic hook
 * Single Responsibility: System health monitoring and settings management
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getHealthStatus, formatUptime } from '../../../services/healthService';
import { usePolling } from '../../../hooks/useInterval';
import { REFRESH_INTERVALS } from '../../../core/config';

const NOTIFICATIONS_KEY = '@solar_monitor_notifications';

/**
 * Settings hook - manages all settings state and data
 * @returns {Object} Settings state and handlers
 */
export const useSettings = () => {
  // State
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  
  // App Preferences
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Load User Preferences
  useEffect(() => {
    const loadPrefs = async () => {
      try {
        const stored = await AsyncStorage.getItem(NOTIFICATIONS_KEY);
        if (stored !== null) {
          setNotificationsEnabled(stored === 'true');
        }
      } catch (e) {
        // ignore
      }
    };
    loadPrefs();
  }, []);

  /**
   * Toggle Notifications
   */
  const toggleNotifications = useCallback(async () => {
    try {
      const newValue = !notificationsEnabled;
      setNotificationsEnabled(newValue);
      await AsyncStorage.setItem(NOTIFICATIONS_KEY, String(newValue));
    } catch (e) {
      console.error('Failed to save notification preference', e);
    }
  }, [notificationsEnabled]);

  /**
   * Fetch health status
   */
  const fetchHealth = useCallback(async () => {
    try {
      setError(null);
      
      const result = await getHealthStatus();
      
      if (result.data) {
        setHealthData(result.data);
      } else if (result.error) {
        setError(result.error);
      }
      
    } catch (err) {
      setError(err.message || 'Sistem durumu alınamadı');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  /**
   * Initial fetch
   */
  useEffect(() => {
    fetchHealth();
  }, [fetchHealth]);

  /**
   * Auto-refresh
   */
  usePolling(fetchHealth, REFRESH_INTERVALS.HEALTH, !loading);

  /**
   * Manual refresh
   */
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchHealth();
  }, [fetchHealth]);

  /**
   * Formatted uptime
   */
  const uptimeFormatted = useMemo(() => {
    if (!healthData?.uptimeSeconds) return '--';
    return formatUptime(healthData.uptimeSeconds);
  }, [healthData]);

  /**
   * Health status items for UI
   */
  const healthItems = useMemo(() => {
    if (!healthData) return [];
    
    return [
      {
        id: 'mongo',
        label: 'MongoDB Bağlantısı',
        value: healthData.mongodbConnected ? 'Bağlı' : 'Bağlantı Yok',
        status: healthData.mongodbConnected ? 'success' : 'error',
        icon: 'database',
      },
      {
        id: 'weather',
        label: 'Hava Durumu API',
        value: healthData.weatherApiAvailable ? 'Aktif' : 'Pasif',
        status: healthData.weatherApiAvailable ? 'success' : 'warning',
        icon: 'cloud',
      },
      {
        id: 'scheduler',
        label: 'Zamanlayıcı',
        value: healthData.schedulerRunning ? 'Çalışıyor' : 'Durduruldu',
        status: healthData.schedulerRunning ? 'success' : 'warning',
        icon: 'clock',
      },
      {
        id: 'devices',
        label: 'Aktif Cihazlar',
        value: `${healthData.activeDevices} cihaz`,
        status: healthData.activeDevices > 0 ? 'success' : 'neutral',
        icon: 'cpu',
      },
      {
        id: 'uptime',
        label: 'Çalışma Süresi',
        value: uptimeFormatted,
        status: 'neutral',
        icon: 'timer',
      },
      {
        id: 'lastMeasurement',
        label: 'Son Ölçüm',
        value: healthData.lastMeasurementAt 
          ? new Date(healthData.lastMeasurementAt).toLocaleTimeString('tr-TR')
          : '--',
        status: 'neutral',
        icon: 'activity',
      },
    ];
  }, [healthData, uptimeFormatted]);

  /**
   * Overall system status
   */
  const systemStatus = useMemo(() => {
    if (!healthData) {
      return { label: 'Kontrol ediliyor...', color: 'neutral', icon: 'info' };
    }
    
    const { status } = healthData;
    
    switch (status) {
      case 'healthy':
        return { label: 'Sistem Sağlıklı', color: 'success', icon: 'check-circle' };
      case 'degraded':
        return { label: 'Sistem Kısmen Çalışıyor', color: 'warning', icon: 'warning' };
      case 'unhealthy':
        return { label: 'Sistem Sorunlu', color: 'error', icon: 'x-circle' };
      default:
        return { label: 'Durum Belirsiz', color: 'neutral', icon: 'info' };
    }
  }, [healthData]);

  return {
    // Data
    healthData,
    healthItems,
    systemStatus,
    uptimeFormatted,
    
    // Preferences
    notificationsEnabled,
    toggleNotifications,
    
    // State
    loading,
    refreshing,
    error,
    
    // Actions
    onRefresh,
    refetch: fetchHealth,
  };
};

export default useSettings;
