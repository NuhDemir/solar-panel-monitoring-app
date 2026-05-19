/**
 * useFinance Hook
 * Handles financial calculations for the solar system.
 */

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getMonthlyStats, getYearlyStats } from '../../../services/analyticsService';

// Storage keys
const STORAGE_KEYS = {
  SYSTEM_COST: '@doxa_finance_system_cost',
  UNIT_PRICE: '@doxa_finance_unit_price',
};

// Defaults
const DEFAULTS = {
  SYSTEM_COST: 75000, // TL
  UNIT_PRICE: 2.8, // TL/kWh
};

export const useFinance = () => {
  const [loading, setLoading] = useState(true);
  const [systemCost, setSystemCost] = useState(DEFAULTS.SYSTEM_COST);
  const [unitPrice, setUnitPrice] = useState(DEFAULTS.UNIT_PRICE);
  
  const [totalProduction, setTotalProduction] = useState(0); // kWh
  const [monthlyProduction, setMonthlyProduction] = useState(0); // kWh

  // Load settings and fetch data
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        // Load local settings
        const cost = await AsyncStorage.getItem(STORAGE_KEYS.SYSTEM_COST);
        const price = await AsyncStorage.getItem(STORAGE_KEYS.UNIT_PRICE);
        
        if (cost) setSystemCost(parseFloat(cost));
        if (price) setUnitPrice(parseFloat(price));

        // Fetch real data from backend
        const deviceId = 'ESP001'; // Default device
        
        // Parallel fetch
        const [mRes, yRes] = await Promise.all([
            getMonthlyStats(deviceId, { months: 1 }), // Latest month
            getYearlyStats(deviceId) // All years
        ]);

        if (mRes.data && mRes.data.length > 0) {
            // Wh -> kWh
            setMonthlyProduction((mRes.data[0].energyWh || 0) / 1000);
        }

        if (yRes.data && yRes.data.length > 0) {
            // Sum of all years for lifetime total
            const totalWh = yRes.data.reduce((acc, curr) => acc + (curr.energyWh || 0), 0);
            setTotalProduction(totalWh / 1000);
        }

      } catch (e) {
        console.error('Failed to init finance', e);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Save Settings
  const updateSettings = useCallback(async (cost, price) => {
    try {
      if (cost !== null && cost !== undefined && cost !== '') {
        await AsyncStorage.setItem(STORAGE_KEYS.SYSTEM_COST, cost.toString());
        setSystemCost(parseFloat(cost));
      }
      if (price !== null && price !== undefined && price !== '') {
        await AsyncStorage.setItem(STORAGE_KEYS.UNIT_PRICE, price.toString());
        setUnitPrice(parseFloat(price));
      }
    } catch (e) {
      console.error('Failed to save finance settings', e);
    }
  }, []);

  // Calculations
  const totalSavings = totalProduction * unitPrice;
  const monthlySavings = monthlyProduction * unitPrice;
  
  // ROI Calculation
  const roiPercentage = Math.min(100, (totalSavings / systemCost) * 100);
  const remainingCost = Math.max(0, systemCost - totalSavings);
  
  // Break-even Date Estimate
  const dailySavings = (monthlySavings / 30);
  const daysToBreakEven = dailySavings > 0 ? remainingCost / dailySavings : 0;
  
  const breakEvenDate = new Date();
  breakEvenDate.setDate(breakEvenDate.getDate() + daysToBreakEven);

  return {
    loading,
    systemCost,
    unitPrice,
    totalSavings,
    monthlySavings,
    roiPercentage,
    remainingCost,
    breakEvenDate,
    updateSettings
  };
};
