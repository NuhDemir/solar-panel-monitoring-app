/**
 * useStats - Stats business logic hook
 * Single Responsibility: Statistics data fetching, period management, summary calculation
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { getStatsByPeriod, calculateSummary } from '../../../services/analyticsService';
import { DEVICE_CONFIG, PERIODS, PERIOD_OPTIONS } from '../../../core/config';

/**
 * Stats hook - manages all statistics state and data
 * @param {string} deviceId - Device identifier
 * @returns {Object} Stats state and handlers
 */
export const useStats = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  // State
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState(PERIODS.DAILY);

  /**
   * Fetch stats based on selected period
   */
  const fetchStats = useCallback(async () => {
    try {
      setError(null);
      
      const result = await getStatsByPeriod(deviceId, selectedPeriod);
      
      if (result.error) {
        setError(result.error);
        setStats([]);
      } else {
        setStats(result.data);
      }
      
    } catch (err) {
      setError(err.message || 'İstatistikler alınamadı');
      setStats([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [deviceId, selectedPeriod]);

  /**
   * Fetch on mount and when period changes
   */
  useEffect(() => {
    setLoading(true);
    fetchStats();
  }, [fetchStats]);

  /**
   * Manual refresh handler
   */
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchStats();
  }, [fetchStats]);

  /**
   * Period change handler
   */
  const onPeriodChange = useCallback((period) => {
    if (period !== selectedPeriod) {
      setSelectedPeriod(period);
      setLoading(true);
    }
  }, [selectedPeriod]);

  /**
   * Calculated summary from stats
   */
  const summary = useMemo(() => {
    return calculateSummary(stats);
  }, [stats]);

  /**
   * Get period label
   */
  const periodLabel = useMemo(() => {
    const option = PERIOD_OPTIONS.find(p => p.key === selectedPeriod);
    return option?.label || selectedPeriod;
  }, [selectedPeriod]);

  /**
   * Format stat item for display
   */
  const formatStatItem = useCallback((stat) => {
    let label = '';
    
    switch (selectedPeriod) {
      case PERIODS.HOURLY:
        label = `${stat.hour}:00`;
        break;
      case PERIODS.DAILY:
        label = stat.date 
          ? new Date(stat.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })
          : `Gün ${stat.day}`;
        break;
      case PERIODS.WEEKLY:
        label = `Hafta ${stat.weekNumber}`;
        break;
      case PERIODS.MONTHLY:
        const monthNames = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
        label = monthNames[stat.month - 1] || `Ay ${stat.month}`;
        break;
      default:
        label = stat.id;
    }
    
    return {
      ...stat,
      label,
      avgVoltageFormatted: stat.avgVoltage?.toFixed(2) || '0.00',
      maxVoltageFormatted: stat.maxVoltage?.toFixed(2) || '0.00',
      minVoltageFormatted: stat.minVoltage?.toFixed(2) || '0.00',
    };
  }, [selectedPeriod]);

  /**
   * Formatted stats for display
   */
  const formattedStats = useMemo(() => {
    return stats.map(formatStatItem);
  }, [stats, formatStatItem]);

  return {
    // Data
    stats: formattedStats,
    summary,
    
    // Period
    selectedPeriod,
    periodLabel,
    periodOptions: PERIOD_OPTIONS,
    onPeriodChange,
    
    // State
    loading,
    refreshing,
    error,
    
    // Actions
    onRefresh,
    refetch: fetchStats,
  };
};

export default useStats;
