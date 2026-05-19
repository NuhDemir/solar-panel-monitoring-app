/**
 * useForecast - Voltage Forecast Business Logic Hook
 * Single Responsibility: Forecast data fetching and state management
 * 
 * Uses backend endpoints:
 * - /api/v1/forecast/hourly/{deviceId}?hours={hours}
 * - /api/v1/forecast/daily/{deviceId}?days={days}
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { 
  getHourlyVoltageForecast, 
  getDailyVoltageForecast,
  FORECAST_LIMITS 
} from '../../../services/forecastService';
import { DEVICE_CONFIG } from '../../../core/config';

/**
 * Forecast hook - manages all forecast state and data
 * @param {string} deviceId - Device identifier
 * @returns {Object} Forecast state and handlers
 */
export const useForecast = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  // Data State
  const [hourlyData, setHourlyData] = useState(null);
  const [dailyData, setDailyData] = useState(null);
  
  // UI State
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [selectedView, setSelectedView] = useState('hourly'); // 'hourly' | 'daily'
  
  // Input State for hours/days
  const [hoursCount, setHoursCount] = useState(FORECAST_LIMITS.HOURLY.DEFAULT);
  const [daysCount, setDaysCount] = useState(FORECAST_LIMITS.DAILY.DEFAULT);
  const [inputHours, setInputHours] = useState(String(FORECAST_LIMITS.HOURLY.DEFAULT));
  const [inputDays, setInputDays] = useState(String(FORECAST_LIMITS.DAILY.DEFAULT));

  /**
   * Fetch hourly forecast data
   */
  const fetchHourlyData = useCallback(async (hours = hoursCount) => {
    try {
      setError(null);
      const result = await getHourlyVoltageForecast(deviceId, hours);
      
      if (result.data) {
        setHourlyData(result.data);
        return true;
      } else {
        setError(result.error || 'Saatlik tahmin verileri alınamadı');
        return false;
      }
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, [deviceId, hoursCount]);

  /**
   * Fetch daily forecast data
   */
  const fetchDailyData = useCallback(async (days = daysCount) => {
    try {
      setError(null);
      const result = await getDailyVoltageForecast(deviceId, days);
      
      if (result.data) {
        setDailyData(result.data);
        return true;
      } else {
        setError(result.error || 'Günlük tahmin verileri alınamadı');
        return false;
      }
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, [deviceId, daysCount]);

  /**
   * Fetch data based on current view
   */
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      if (selectedView === 'hourly') {
        await fetchHourlyData();
      } else {
        await fetchDailyData();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedView, fetchHourlyData, fetchDailyData]);

  /**
   * Handle hours input submit
   */
  const submitHoursInput = useCallback(() => {
    const parsed = parseInt(inputHours, 10);
    
    if (isNaN(parsed)) {
      setInputHours(String(hoursCount));
      return;
    }
    
    // Validate within limits
    const validHours = Math.max(
      FORECAST_LIMITS.HOURLY.MIN, 
      Math.min(FORECAST_LIMITS.HOURLY.MAX, parsed)
    );
    
    setHoursCount(validHours);
    setInputHours(String(validHours));
    setLoading(true);
    fetchHourlyData(validHours).finally(() => setLoading(false));
  }, [inputHours, hoursCount, fetchHourlyData]);

  /**
   * Handle days input submit
   */
  const submitDaysInput = useCallback(() => {
    const parsed = parseInt(inputDays, 10);
    
    if (isNaN(parsed)) {
      setInputDays(String(daysCount));
      return;
    }
    
    // Validate within limits
    const validDays = Math.max(
      FORECAST_LIMITS.DAILY.MIN, 
      Math.min(FORECAST_LIMITS.DAILY.MAX, parsed)
    );
    
    setDaysCount(validDays);
    setInputDays(String(validDays));
    setLoading(true);
    fetchDailyData(validDays).finally(() => setLoading(false));
  }, [inputDays, daysCount, fetchDailyData]);

  /**
   * Initial fetch
   */
  useEffect(() => {
    fetchData();
  }, []);

  /**
   * Refetch when view changes
   */
  useEffect(() => {
    if (!loading) {
      if (selectedView === 'hourly' && !hourlyData) {
        fetchHourlyData();
      } else if (selectedView === 'daily' && !dailyData) {
        fetchDailyData();
      }
    }
  }, [selectedView]);

  /**
   * Manual refresh
   */
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchData();
  }, [fetchData]);

  /**
   * Change view (hourly/daily)
   */
  const changeView = useCallback((view) => {
    setSelectedView(view);
    setError(null);
  }, []);

  /**
   * Summary data for header cards
   */
  const summaryData = useMemo(() => {
    if (selectedView === 'hourly' && hourlyData?.forecasts?.length > 0) {
      const forecasts = hourlyData.forecasts;
      const voltages = forecasts.map(f => f.expectedVoltage);
      const maxVoltage = Math.max(...voltages);
      const avgVoltage = voltages.reduce((a, b) => a + b, 0) / voltages.length;
      const peakIndex = voltages.indexOf(maxVoltage);
      
      return {
        currentExpected: forecasts[0]?.expectedVoltage || 0,
        maxVoltage: maxVoltage,
        avgVoltage: avgVoltage,
        peakHour: forecasts[peakIndex]?.formattedTime || '--:--',
        totalHours: forecasts.length,
        avgConfidence: Math.round(
          forecasts.reduce((a, f) => a + f.confidence, 0) / forecasts.length * 100
        ),
      };
    }

    if (selectedView === 'daily' && dailyData?.forecasts?.length > 0) {
      const forecasts = dailyData.forecasts;
      const peakVoltages = forecasts.map(f => f.peakVoltage);
      const maxPeak = Math.max(...peakVoltages);
      const avgDaily = forecasts.reduce((a, f) => a + f.avgVoltage, 0) / forecasts.length;
      
      return {
        currentExpected: forecasts[0]?.avgVoltage || 0,
        maxVoltage: maxPeak,
        avgVoltage: avgDaily,
        peakHour: forecasts[0]?.dayName || 'Bugün',
        totalDays: forecasts.length,
        avgProductionHours: Math.round(
          forecasts.reduce((a, f) => a + f.productionHours, 0) / forecasts.length
        ),
      };
    }

    return {
      currentExpected: 0,
      maxVoltage: 0,
      avgVoltage: 0,
      peakHour: '--:--',
      totalHours: 0,
      avgConfidence: 0,
    };
  }, [selectedView, hourlyData, dailyData]);

  /**
   * Current forecasts based on selected view
   */
  const currentForecasts = useMemo(() => {
    if (selectedView === 'hourly') {
      return hourlyData?.forecasts || [];
    }
    return dailyData?.forecasts || [];
  }, [selectedView, hourlyData, dailyData]);

  return {
    // Data
    hourlyData,
    dailyData,
    currentForecasts,
    summaryData,
    
    // View
    selectedView,
    changeView,
    
    // Input controls
    hoursCount,
    daysCount,
    inputHours,
    inputDays,
    setInputHours,
    setInputDays,
    submitHoursInput,
    submitDaysInput,
    
    // Limits (for UI validation display)
    limits: FORECAST_LIMITS,
    
    // State
    loading,
    refreshing,
    error,
    
    // Actions
    onRefresh,
    refetch: fetchData,
  };
};

export default useForecast;
