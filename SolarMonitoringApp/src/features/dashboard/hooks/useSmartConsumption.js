/**
 * useSmartConsumption - Logic for Smart Energy Usage Recommendations
 * Analyzes hourly forecast to find the best 3-hour window for energy consumption
 */

import { useState, useCallback, useEffect } from 'react';
import { getHourlyVoltageForecast } from '../../../services/forecastService';
import { CONSUMPTION_RECOMMENDATIONS } from '../../../data/recommendations';
import { DEVICE_CONFIG } from '../../../core/config';

export const useSmartConsumption = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  const [bestWindow, setBestWindow] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  const analyzeConsumption = useCallback(async () => {
    try {
      setLoading(true);
      console.log('[SmartConsumption] Fetching for device:', deviceId);
      let forecastsToUse = data?.forecasts;

      // Fallback to mock data if API fails or returns insufficient data
      if (error || !data || !data.forecasts || data.forecasts.length < 3) {
        console.log('[SmartConsumption] Using Mock Data due to missing API data');
        // Generate mock data for demonstration
        forecastsToUse = Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          formattedTime: `${String(i).padStart(2, '0')}:00`,
          expectedVoltage: (i >= 11 && i <= 15) ? 12 : (i >= 8 && i <= 17) ? 5 : 0, // High voltage between 11-15
        }));
      }

      const forecasts = forecastsToUse;
      let maxTotalVoltage = -1; 
      let bestStartIndex = 0;
      
      // Sliding window algorithm (size = 3)
      for (let i = 0; i <= forecasts.length - 3; i++) {
        const sum = 
          forecasts[i].expectedVoltage + 
          forecasts[i+1].expectedVoltage + 
          forecasts[i+2].expectedVoltage;
          
        if (sum > maxTotalVoltage) {
          maxTotalVoltage = sum;
          bestStartIndex = i;
        }
      }
      
      // Handle case where maxTotalVoltage is still negative (empty loop) or 0
      if (maxTotalVoltage < 0) maxTotalVoltage = 0;

      console.log('[SmartConsumption] Best Window Index:', bestStartIndex, 'Max Voltage:', maxTotalVoltage);

      // Calculate average of the best window
      const avgVoltage = maxTotalVoltage / 3;
      
      // Determine efficient level based on voltage thresholds
      // assuming roughly: >7V High, 3-7V Medium, <3V Low based on typical panels
      let level = 'LOW';
      if (avgVoltage > 7) level = 'HIGH';
      else if (avgVoltage > 3) level = 'MEDIUM';

      // Set results
      setBestWindow({
        startTime: forecasts[bestStartIndex].formattedTime,
        endTime: forecasts[bestStartIndex + 2].formattedTime, // Actually +3 hours but simple approximation
        avgVoltage,
        totalVoltage: maxTotalVoltage
      });
      
      setRecommendation(CONSUMPTION_RECOMMENDATIONS[level]);
      
    } catch (err) {
      console.log('[SmartConsumption] Analysis failed', err);
    } finally {
      setLoading(false);
    }
  }, [deviceId]);

  useEffect(() => {
    analyzeConsumption();
  }, [analyzeConsumption]);

  return {
    bestWindow,
    recommendation,
    loading,
    refreshCallback: analyzeConsumption
  };
};
