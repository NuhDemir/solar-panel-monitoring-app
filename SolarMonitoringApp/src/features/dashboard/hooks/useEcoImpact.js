/**
 * useEcoImpact - Logic for Environmental Impact Calculation
 * Converts energy stats into gamified eco-metrics (Trees, CO2)
 */

import { useState, useCallback, useEffect } from 'react';
import { getDailyVoltageForecast } from '../../../services/forecastService';
import { ECO_CONSTANTS, ECO_MESSAGES } from '../../../data/ecoImpact.js';
import { DEVICE_CONFIG } from '../../../core/config';

export const useEcoImpact = (deviceId = DEVICE_CONFIG.DEFAULT_DEVICE_ID) => {
  const [impactData, setImpactData] = useState(null);
  const [loading, setLoading] = useState(true);

  const calculateImpact = useCallback(async () => {
    try {
      setLoading(true);
      
      // Get today's forecast to estimate daily production
      const { data, error } = await getDailyVoltageForecast(deviceId, 1);
      
      let dailyStats = null;
      
      // Fallback/Mock logic if API fails or empty (for simulation)
      if (error || !data || !data.forecasts || data.forecasts.length === 0) {
        console.log('[EcoImpact] using mock data');
        dailyStats = {
          avgVoltage: 12, // Mock average voltage
          productionHours: 8 // Mock 8 hours of sun
        };
      } else {
        dailyStats = data.forecasts[0];
      }

      // Calculation Formula: Power (W) = Voltage (V) * Current (I)
      // Energy (kWh) = Power (W) * Time (h) / 1000
      const estimatedAmps = ECO_CONSTANTS.ESTIMATED_AMPS;
      const estimatedWatts = dailyStats.avgVoltage * estimatedAmps;
      const estimatedDailyKwh = (estimatedWatts * dailyStats.productionHours) / 1000;

      // Eco Impact
      const savedCo2 = estimatedDailyKwh * ECO_CONSTANTS.CO2_PER_KWH; // kg
      const plantedTrees = savedCo2 / ECO_CONSTANTS.CO2_PER_TREE;
      
      // Select Message Category
      let category = 'ZERO';
      if (plantedTrees > 0.1) category = 'HIGH'; // Adjusted very low for 1-day demo (since 1 tree needs ~50kWh)
      else if (plantedTrees > 0.05) category = 'MEDIUM';
      else if (plantedTrees > 0.01) category = 'LOW';

      // Prepare UI Data
      setImpactData({
        kwh: estimatedDailyKwh.toFixed(2),
        co2: savedCo2.toFixed(3),
        trees: plantedTrees.toFixed(4), // Show small fractions for daily view
        message: ECO_MESSAGES[category],
        percentageOfTree: Math.min(100, Math.round(plantedTrees * 100)) // 1 Tree = 100%
      });

    } catch (err) {
      console.log('[EcoImpact] Calculation failed', err);
    } finally {
      setLoading(false);
    }
  }, [deviceId]);

  useEffect(() => {
    calculateImpact();
  }, [calculateImpact]);

  return {
    impactData,
    loading,
    refreshCallback: calculateImpact
  };
};
