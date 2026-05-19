/**
 * ForecastScreen - Voltage Forecast Display
 * Single Responsibility: Rendering only - receives all data via useForecast hook
 * 
 * Uses backend endpoints:
 * - /api/v1/forecast/hourly/{deviceId}?hours={hours}
 * - /api/v1/forecast/daily/{deviceId}?days={days}
 */

import React, { memo } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  RefreshControl,
  ActivityIndicator,
  Dimensions,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  CalendarBlank, 
  Lightning,
  TrendUp,
  Clock,
  ChartLine,
  Warning,
  Info
} from 'phosphor-react-native';

import { useForecast } from './hooks/useForecast';
import { 
  HourlyForecastCard, 
  DailyForecastCard, 
  ForecastSummaryCard,
  ViewSelector,
  ForecastInput 
} from './components';
import { AnimatedEntry } from '../../components';
import { styles } from './Forecast.styles';
import { colors } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

// Responsive GIF sizing
const GIF_WIDTH = SCREEN_WIDTH * 0.8;
const GIF_HEIGHT = GIF_WIDTH * 0.6;

/**
 * ForecastScreen component
 */
const ForecastScreen = () => {
  // Get all data and handlers from hook
  const {
    currentForecasts,
    summaryData,
    selectedView,
    changeView,
    // Input controls
    inputHours,
    inputDays,
    setInputHours,
    setInputDays,
    submitHoursInput,
    submitDaysInput,
    // Limits
    limits,
    // State
    loading,
    refreshing,
    error,
    onRefresh,
  } = useForecast();

  // Loading state
  if (loading && currentForecasts.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary.main} />
          <Text style={styles.loadingText}>Voltaj tahminleri yükleniyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primary.main]}
            />
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <AnimatedEntry index={0}>
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>Voltaj Tahmini</Text>
                <Text style={styles.subtitle}>Gelecek Üretim Tahmini</Text>
              </View>
              <Lightning color={colors.primary.main} size={isSmallDevice ? 28 : 32} weight="fill" />
            </View>
          </AnimatedEntry>

          {/* Illustration */}
          <View >
            <Image
              source={require('../../assets/animations/paper.gif')}
              style={styles.illustration}
              resizeMode="contain"
            />
          </View>

          {/* View Selector */}
          <AnimatedEntry index={1}>
            <ViewSelector 
              selected={selectedView} 
              onSelect={changeView} 
            />
          </AnimatedEntry>

          {/* Input Control - Based on selected view */}
          <AnimatedEntry index={2}>
            {selectedView === 'hourly' ? (
              <ForecastInput
                label={`Kaç saat sonrasını tahmin et? (${limits.HOURLY.MIN}-${limits.HOURLY.MAX})`}
                value={inputHours}
                onChangeText={setInputHours}
                onSubmit={submitHoursInput}
                placeholder="12"
                unit="saat"
                min={limits.HOURLY.MIN}
                max={limits.HOURLY.MAX}
              />
            ) : (
              <ForecastInput
                label={`Kaç gün sonrasını tahmin et? (${limits.DAILY.MIN}-${limits.DAILY.MAX})`}
                value={inputDays}
                onChangeText={setInputDays}
                onSubmit={submitDaysInput}
                placeholder="7"
                unit="gün"
                min={limits.DAILY.MIN}
                max={limits.DAILY.MAX}
              />
            )}
          </AnimatedEntry>

          {/* Error State */}
          {error && (
            <View style={styles.errorContainer}>
              <Warning color={colors.error.main} size={24} weight="fill" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Summary Cards */}
          <AnimatedEntry index={3}>
            <View style={styles.summarySection}>
              <ForecastSummaryCard
                label={selectedView === 'hourly' ? 'İlk Saat' : 'Bugün Ort'}
                value={summaryData.currentExpected.toFixed(2)}
                unit="V"
                color={colors.primary.main}
                icon={<Lightning size={isSmallDevice ? 20 : 24} color={colors.primary.main} weight="fill" />}
              />
              <ForecastSummaryCard
                label="Maks Voltaj"
                value={summaryData.maxVoltage.toFixed(2)}
                unit="V"
                color={colors.success.main}
                icon={<TrendUp size={isSmallDevice ? 20 : 24} color={colors.success.main} weight="fill" />}
              />
              <ForecastSummaryCard
                label={selectedView === 'hourly' ? 'Peak Saat' : 'Ortalama'}
                value={selectedView === 'hourly' ? summaryData.peakHour : summaryData.avgVoltage.toFixed(2)}
                unit={selectedView === 'hourly' ? '' : 'V'}
                color={colors.warning.main}
                icon={<ChartLine size={isSmallDevice ? 20 : 24} color={colors.warning.main} weight="fill" />}
              />
            </View>
          </AnimatedEntry>

          {/* Hourly View */}
          {selectedView === 'hourly' && (
            <AnimatedEntry index={4}>
              <View style={styles.hourlySection}>
                <View style={styles.sectionHeader}>
                  <Clock size={20} color={colors.neutral.text} weight="bold" />
                  <Text style={styles.sectionTitle}>Saatlik Voltaj Tahmini</Text>
                  <Text style={styles.sectionCount}>{currentForecasts.length} saat</Text>
                </View>
                
                {currentForecasts.length > 0 ? (
                  <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.hourlyScroll}
                  >
                    {currentForecasts.map((item) => (
                      <HourlyForecastCard
                        key={item.id}
                        formattedTime={item.formattedTime}
                        expectedVoltage={item.expectedVoltage}
                        confidence={item.confidence}
                        confidencePercent={item.confidencePercent}
                        weatherFactor={item.weatherFactor}
                        weatherFactorPercent={item.weatherFactorPercent}
                      />
                    ))}
                  </ScrollView>
                ) : (
                  <View style={styles.emptyContainer}>
                    <Info color={colors.neutral.disabled} size={40} weight="light" />
                    <Text style={styles.emptyText}>
                      Saatlik tahmin verisi bulunmuyor.{'\n'}
                      Yukarıdan saat sayısını girin ve "Tahmin Et" butonuna basın.
                    </Text>
                  </View>
                )}
              </View>
            </AnimatedEntry>
          )}

          {/* Daily View */}
          {selectedView === 'daily' && (
            <AnimatedEntry index={5}>
              <View style={styles.dailySection}>
                <View style={styles.sectionHeader}>
                  <CalendarBlank size={20} color={colors.neutral.text} weight="bold" />
                  <Text style={styles.sectionTitle}>Günlük Voltaj Tahmini</Text>
                  <Text style={styles.sectionCount}>{currentForecasts.length} gün</Text>
                </View>
                
                {currentForecasts.length > 0 ? (
                  currentForecasts.map((item) => (
                    <DailyForecastCard
                      key={item.id}
                      dayName={item.dayName}
                      formattedDate={item.formattedDate}
                      peakVoltage={item.peakVoltage}
                      avgVoltage={item.avgVoltage}
                      productionHours={item.productionHours}
                      weatherFactor={item.weatherFactor}
                      weatherFactorPercent={item.weatherFactorPercent}
                    />
                  ))
                ) : (
                  <View style={styles.emptyContainer}>
                    <Info color={colors.neutral.disabled} size={40} weight="light" />
                    <Text style={styles.emptyText}>
                      Günlük tahmin verisi bulunmuyor.{'\n'}
                      Yukarıdan gün sayısını girin ve "Tahmin Et" butonuna basın.
                    </Text>
                  </View>
                )}
              </View>
            </AnimatedEntry>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default memo(ForecastScreen);
