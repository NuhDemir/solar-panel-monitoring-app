/**
 * DashboardScreen - Pure UI Component
 * Single Responsibility: Rendering only - receives all data via useDashboard hook
 * Matches the premium design with proper FSD architecture
 */

import React, { memo } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Image,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { Info, CurrencyCircleDollar } from 'phosphor-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useDashboard } from './hooks/useDashboard';
import { useSmartConsumption } from './hooks/useSmartConsumption';
import { useEcoImpact } from './hooks/useEcoImpact';
import { MainVoltageCard, EfficiencyCard, InfoCard, WeatherCard, SmartConsumptionCard, EcoImpactCard, MaintenanceAlert } from './components';
import { styles } from './Dashboard.styles';
import { colors, spacing } from '../../core/theme';
import { ActionMenu, QuickAccessMenu, Skeleton, AnimatedEntry } from '../../components';
import { THRESHOLDS } from '../../core/config';

// ... (getStatusConfig, getLightLevel, formatTime functions remain the same) ...

/**
 * Get status badge configuration
 * @param {string} status - Current status
 * @returns {Object} Status config with colors and label
 */
const getStatusConfig = (status) => {
  switch (status) {
    case 'normal':
      return { 
        bg: colors.success.light, 
        text: colors.success.main, 
        label: 'Aktif' 
      };
    case 'warning':
      return { 
        bg: colors.warning.light, 
        text: colors.warning.main, 
        label: 'Uyarı' 
      };
    case 'critical':
      return { 
        bg: colors.error.light, 
        text: colors.error.main, 
        label: 'Kritik' 
      };
    case 'night':
      return { 
        bg: colors.neutral.border, 
        text: colors.neutral.textSecondary, 
        label: 'Gece' 
      };
    default:
      return { 
        bg: colors.neutral.border, 
        text: colors.neutral.textSecondary, 
        label: 'Bağlanıyor' 
      };
  }
};

/**
 * Get light level description from voltage
 * @param {number} voltage - Current voltage
 * @returns {string} Light level description
 */
const getLightLevel = (voltage) => {
  if (voltage > THRESHOLDS.HIGH_VOLTAGE) return 'Yüksek';
  if (voltage > 8) return 'Orta';
  if (voltage > 0) return 'Düşük';
  return '--';
};

/**
 * Format time from ISO string
 * @param {string} isoString - ISO date string
 * @returns {string} Formatted time
 */
const formatTime = (isoString) => {
  if (!isoString) return '--:--';
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '--:--';
  }
};

/**
 * DashboardScreen component
 */
const DashboardScreen = ({ navigation }) => {
  // Get all data and handlers from hook
  const {
    panelData,
    weatherData,
    alerts,
    weatherInfo,
    loading: dashboardLoading,
    refreshing,
    error,
    onRefresh: onDashboardRefresh,
    lastUpdated,
  } = useDashboard();

  // Smart Consumption Hook
  const {
    bestWindow,
    recommendation,
    loading: smartLoading,
    refreshCallback: refreshSmartConsumption
  } = useSmartConsumption();

  // Eco Impact Hook
  const {
    impactData,
    loading: ecoLoading,
    refreshCallback: refreshEcoImpact
  } = useEcoImpact();

  // Combined Refresh Handler
  const handleRefresh = () => {
    onDashboardRefresh();
    refreshSmartConsumption();
    refreshEcoImpact();
  };

  // Maintenance Handler
  const handleMaintenancePress = () => {
    navigation.navigate('Suggestions');
  };

  // Computed values
  const voltage = panelData?.currentVoltage ?? 0;
  const expectedVoltage = panelData?.expectedVoltage ?? 0;
  const efficiency = panelData?.efficiencyPercentage ?? 0;
  const status = panelData?.status ?? 'unknown';
  const lastMeasurement = panelData?.lastMeasurement;
  const voltageDiff = expectedVoltage - voltage;

  const statusConfig = getStatusConfig(status);

  // Loading state
  if (dashboardLoading && !panelData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ padding: spacing.md, gap: spacing.md, flex: 1 }}>
            {/* Header Skeleton */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
               <View>
                 <Skeleton width={120} height={28} style={{ marginBottom: 4 }} />
                 <Skeleton width={150} height={16} />
               </View>
               <Skeleton width={80} height={32} borderRadius={16} />
            </View>

            {/* Weather & Smart Skeleton */}
             <Skeleton width="100%" height={80} borderRadius={16} />
             <Skeleton width="100%" height={100} borderRadius={16} />

            {/* Main Voltage Skeleton */}
            <Skeleton width="100%" height={160} borderRadius={24} />

             {/* Grid */}
             <View style={{ flexDirection: 'row', gap: spacing.md }}>
               <Skeleton style={{ flex: 1 }} height={90} borderRadius={16} />
               <Skeleton style={{ flex: 1 }} height={90} borderRadius={16} />
             </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary.main]}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Solar Takip</Text>
            <Text style={styles.subGreeting}>Sistem Verimliliği</Text>
          </View>
          <View style={{ alignItems: 'flex-end', gap: spacing.sm }}>
            <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
              <Text style={[styles.statusText, { color: statusConfig.text }]}>
                {statusConfig.label}
              </Text>
            </View>
            <QuickAccessMenu />
          </View>
        </View>

        {/* Smart Maintenance Alert */}
        <AnimatedEntry index={0}>
           <MaintenanceAlert alerts={alerts} onPress={handleMaintenancePress} />
        </AnimatedEntry>

        {/* GIF Animation */}
        <View style={styles.illustrationContainer}>
          <Image 
            source={require('../../assets/animations/solar-energy.gif')} 
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <View>
              <Text style={styles.errorTitle}>⚠️ Bağlantı Hatası</Text>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          </View>
        )}

        {/* Weather Card - Bartın Open-Meteo */}
        <AnimatedEntry index={1}>
           <WeatherCard weatherData={weatherData} />
        </AnimatedEntry>

        {/* Smart Consumption Advice Card (New Feature) */}
        {!smartLoading && bestWindow && recommendation && (
          <AnimatedEntry index={2}>
            <SmartConsumptionCard 
              bestWindow={bestWindow}
              recommendation={recommendation}
              loading={smartLoading}
            />
          </AnimatedEntry>
        )}

        {/* Main Voltage Card */}
        <AnimatedEntry index={3}>
          <MainVoltageCard 
            voltage={voltage} 
            expectedVoltage={expectedVoltage} 
          />
        </AnimatedEntry>

        {/* Efficiency Card */}
        <AnimatedEntry index={4}>
           <EfficiencyCard efficiency={efficiency} />
        </AnimatedEntry>

        {/* Info Cards Row 1 - Light Level & Last Update */}
        <AnimatedEntry index={5}>
          <View style={styles.grid}>
            <InfoCard
              label="Işık Seviyesi"
              value={getLightLevel(voltage)}
              backgroundColor={colors.warning.light}
              valueColor={colors.warning.main}
            />
            <InfoCard
              label="Son Güncelleme"
              value={formatTime(lastMeasurement)}
              backgroundColor={colors.neutral.border}
              valueColor={colors.neutral.textSecondary}
            />
          </View>
        </AnimatedEntry>

        {/* Info Cards Row 2 - Expected & Diff */}
        <AnimatedEntry index={6}>
          <View style={styles.grid}>
            <InfoCard
              label="Beklenen"
              value={`${expectedVoltage.toFixed(1)}V`}
              backgroundColor={colors.success.light}
              valueColor={colors.success.main}
            />
            <InfoCard
              label="Fark"
              value={`${voltageDiff.toFixed(2)}V`}
              backgroundColor={colors.error.light}
              valueColor={colors.error.main}
            />
          </View>
        </AnimatedEntry>

        {/* Eco Impact Card (Gamification) */}
        {!ecoLoading && impactData && (
          <AnimatedEntry index={7}>
            <EcoImpactCard 
              impactData={impactData}
              loading={ecoLoading}
            />
          </AnimatedEntry>
        )}

        {/* Last Updated Footer */}
        {lastUpdated && (
          <Text style={styles.lastUpdated}>
            Son güncelleme: {lastUpdated.toLocaleTimeString('tr-TR')}
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};


export default memo(DashboardScreen);
