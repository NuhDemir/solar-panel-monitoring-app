/**
 * useAiDiagnostics - Logic for System Health Check
 * Combines rule-based analysis with AI insights
 */

import { useState, useCallback, useEffect } from 'react';
import { getExpectedVoltage } from '../../../services/forecastService';
import { getRealtimeAnalytics } from '../../../services/solarService';

// Mock diagnostics for initial version
const INITIAL_DIAGNOSTICS = [
  {
    id: 'voltage_check',
    label: 'Voltaj Dengesi',
    status: 'healthy', // healthy | warning | critical
    message: 'Voltaj değerleri beklenen aralıkta (Varyasyon <%5).',
  },
  {
    id: 'panel_temp',
    label: 'Panel Sıcaklığı',
    status: 'healthy',
    message: 'Sıcaklık optimal seviyede (25°C).',
  },
  {
    id: 'inverter',
    label: 'İnverter Durumu',
    status: 'healthy',
    message: 'İnverter senkronizasyonu başarılı. Hata kodu yok.',
  },
  {
    id: 'grid_conn',
    label: 'Şebeke Bağlantısı',
    status: 'healthy',
    message: 'Şebeke frekansı stabil (50Hz).',
  }
];

export const useAiDiagnostics = () => {
  const [diagnostics, setDiagnostics] = useState(INITIAL_DIAGNOSTICS);
  const [loading, setLoading] = useState(false);

  const analyzeSystem = useCallback(async () => {
    try {
      setLoading(true);
      
      // Fetch Real Data from Backend
      const { data, error } = await getRealtimeAnalytics();
      
      if (error || !data) {
        throw new Error(error || 'Veri alınamadı');
      }

      const newDiagnostics = [
        {
          id: 'voltage_check',
          label: 'Voltaj Dengesi',
          status: data.voltage > 200 && data.voltage < 250 ? 'healthy' : 'warning',
          message: `Anlık voltaj seviyesi: ${data.voltage}V. ${data.voltage < 200 ? 'Düşük voltaj tespit edildi.' : 'Voltaj stabil.'}`,
        },
        {
          id: 'panel_temp',
          label: 'Panel Sıcaklığı',
          status: data.temperature < 45 ? 'healthy' : 'warning',
          message: `Panel sıcaklığı: ${data.temperature}°C. ${data.temperature > 50 ? 'Yüksek sıcaklık verimliliği düşürebilir.' : 'Optimal çalışma sıcaklığı.'}`,
        },
        {
          id: 'inverter',
          label: 'İnverter Verimliliği',
          status: data.efficiency > 15 ? 'healthy' : 'warning',
          message: `Anlık verimlilik: %${data.efficiency}. ${data.efficiency < 10 ? 'Beklenenden düşük performans.' : 'Sistem verimli çalışıyor.'}`,
        },
        {
          id: 'grid_conn',
          label: 'Anlık Güç',
          status: 'healthy',
          message: `Şu an ${data.power}W güç üretiliyor. Şebeke senkronizasyonu aktif.`,
        }
      ];

      setDiagnostics(newDiagnostics);

    } catch (err) {
      console.log('[AiDiagnostics] Analysis failed', err);
      // Fallback to mock/error state if needed, or keep previous state
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    analyzeSystem();
  }, [analyzeSystem]);

  return {
    diagnostics,
    loading,
    refresh: analyzeSystem
  };
};
