/**
 * useSuggestions - Suggestions business logic hook
 * Single Responsibility: Recommendations fetching, AI integration, and data management
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { getRealtimeStatus, normalizePanelData } from '../../../services/solarService';
import { getWeather } from '../../../services/weatherService';
import { getAIRecommendation } from '../../../services/aiService';
import { usePolling } from '../../../hooks/useInterval';
import { DEVICE_CONFIG, REFRESH_INTERVALS, STATUS, THRESHOLDS } from '../../../core/config';

// Import static recommendations
import recommendationsData from '../../../data/recommendations.json';

/**
 * Suggestions hook - manages all suggestions state and data
 * @param {string} deviceId - Device identifier
 * @returns {Object} Suggestions state and handlers
 */
export const useSuggestions = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  // State
  const [panelData, setPanelData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  
  // AI State
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [aiError, setAiError] = useState(null);
  const [showAiModal, setShowAiModal] = useState(false);

  /**
   * Fetch panel and weather data
   */
  const fetchData = useCallback(async () => {
    try {
      setError(null);
      
      const [panelResult, weatherResult] = await Promise.all([
        getRealtimeStatus(deviceId),
        getWeather(),
      ]);
      
      if (panelResult.data) {
        setPanelData(normalizePanelData(panelResult.data));
      }
      
      if (weatherResult.data) {
        setWeatherData(weatherResult.data);
      }
      
    } catch (err) {
      setError(err.message || 'Veri alınamadı');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [deviceId]);

  /**
   * Fetch AI recommendation
   */
  const fetchAiRecommendation = useCallback(async () => {
    setAiLoading(true);
    setAiError(null);
    setShowAiModal(true);
    
    try {
      const result = await getAIRecommendation(deviceId);
      
      if (result.data) {
        setAiRecommendation(result.data.recommendation);
      } else {
        setAiError(result.error || 'AI önerisi alınamadı');
      }
    } catch (err) {
      setAiError(err.message || 'AI servisi yanıt vermedi');
    } finally {
      setAiLoading(false);
    }
  }, [deviceId]);

  /**
   * Close AI modal
   */
  const closeAiModal = useCallback(() => {
    setShowAiModal(false);
  }, []);

  /**
   * Initial fetch
   */
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /**
   * Auto-refresh
   */
  usePolling(fetchData, REFRESH_INTERVALS.SUGGESTIONS, !loading);

  /**
   * Manual refresh
   */
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData();
  }, [fetchData]);

  /**
   * Generate recommendations based on current data
   */
  const recommendations = useMemo(() => {
    const result = [];
    const { thresholds } = recommendationsData;
    const voltage = panelData?.currentVoltage || 0;
    const efficiency = panelData?.efficiencyPercentage || 0;
    const cloudCover = weatherData?.cloudCover || 0;
    const status = panelData?.status || 'unknown';

    // Night mode
    if (status === STATUS.NIGHT || voltage < thresholds.night_voltage) {
      result.push(...recommendationsData.recommendations.night_mode);
      return result;
    }

    // Weather-based
    if (cloudCover >= thresholds.cloudy_cloud_cover) {
      result.push(...recommendationsData.recommendations.cloudy_weather);
    } else {
      result.push(...recommendationsData.recommendations.sunny_weather);
    }

    // Efficiency-based
    if (efficiency >= thresholds.high_efficiency_min) {
      result.push(...recommendationsData.recommendations.high_efficiency);
    } else if (efficiency >= thresholds.medium_efficiency_min) {
      result.push(...recommendationsData.recommendations.medium_efficiency);
    } else if (efficiency > 0) {
      result.push(...recommendationsData.recommendations.low_efficiency);
    }

    // Random maintenance tip
    const maintenanceTips = recommendationsData.recommendations.maintenance;
    const randomTip = maintenanceTips[Math.floor(Math.random() * maintenanceTips.length)];
    result.push(randomTip);

    return result;
  }, [panelData, weatherData]);

  /**
   * Status info for display
   */
  const statusInfo = useMemo(() => {
    if (!panelData) {
      return { label: 'Veri bekleniyor...', color: 'neutral', icon: 'info' };
    }

    const { status, efficiencyPercentage } = panelData;
    
    switch (status) {
      case STATUS.NIGHT:
        return { label: 'Gece modu aktif', color: 'neutral', icon: 'moon' };
      case STATUS.NORMAL:
        return { label: `Sistem aktif - %${efficiencyPercentage?.toFixed(0)}`, color: 'success', icon: 'check-circle' };
      case STATUS.WARNING:
        return { label: `Uyarı durumu - %${efficiencyPercentage?.toFixed(0)}`, color: 'warning', icon: 'warning' };
      case STATUS.CRITICAL:
        return { label: `Kritik durum - %${efficiencyPercentage?.toFixed(0)}`, color: 'error', icon: 'x-circle' };
      default:
        return { label: 'Durum belirleniyor...', color: 'neutral', icon: 'info' };
    }
  }, [panelData]);

  /**
   * Weather info for display
   */
  const weatherInfo = useMemo(() => {
    if (!weatherData) {
      return { label: 'Hava durumu yükleniyor...', icon: 'cloud', color: 'neutral' };
    }

    const temp = weatherData.temperature || 0;
    const cloud = weatherData.cloudCover || 0;
    
    if (cloud > 70) {
      return { label: `Bulutlu - ${temp.toFixed(1)}°C`, icon: 'cloud', color: 'neutral' };
    }
    if (cloud > 30) {
      return { label: `Parçalı Bulutlu - ${temp.toFixed(1)}°C`, icon: 'cloud-sun', color: 'warning' };
    }
    return { label: `Güneşli - ${temp.toFixed(1)}°C`, icon: 'sun', color: 'warning' };
  }, [weatherData]);

  return {
    // Data
    panelData,
    weatherData,
    recommendations,
    
    // Computed
    statusInfo,
    weatherInfo,
    
    // State
    loading,
    refreshing,
    error,
    
    // AI
    aiLoading,
    aiRecommendation,
    aiError,
    showAiModal,
    fetchAiRecommendation,
    closeAiModal,
    
    // Actions
    onRefresh,
    refetch: fetchData,
  };
};

export default useSuggestions;
