/**
 * StatsScreen - Responsive Pure UI Component
 * Single Responsibility: Rendering only - receives all data via useStats hook
 * 
 * Features:
 * - Fully responsive layout
 * - Pull-to-refresh
 * - Period-based filtering
 * - Summary cards with icons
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
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ChartBar, 
  TrendUp, 
  TrendDown, 
  Lightning,
  Warning,
  Info,
  CaretLeft,
  CaretRight
} from 'phosphor-react-native';

import { useStats } from './hooks/useStats';
import { SummaryCard, StatItem, PeriodSelector, StatsChart } from './components';
import { AnimatedEntry } from '../../components';
import { styles } from './Stats.styles';
import { colors } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallDevice = SCREEN_WIDTH < 375;

// Responsive GIF sizing
const GIF_WIDTH = SCREEN_WIDTH * 0.85;
const GIF_HEIGHT = GIF_WIDTH * 0.75;

/**
 * StatsScreen component
 * Displays statistical analysis of solar panel data
 */
const StatsScreen = () => {
  // Get all data and handlers from hook
  const {
    stats,
    summary,
    selectedPeriod,
    periodLabel,
    periodOptions,
    onPeriodChange,
    loading,
    refreshing,
    error,
    onRefresh,
  } = useStats();

  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(5);

  // Reset page when data changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedPeriod, stats]);

  // Pagination Logic
  const totalPages = Math.ceil(stats.length / itemsPerPage);
  const paginatedStats = stats.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Loading state
  if (loading && stats.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary.main} />
          <Text style={styles.loadingText}>İstatistikler yükleniyor...</Text>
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
            onRefresh={onRefresh}
            colors={[colors.primary.main]}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <AnimatedEntry index={0}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>İstatistikler</Text>
              <Text style={styles.subtitle}>{periodLabel} Analiz</Text>
            </View>
            <ChartBar color={colors.primary.main} size={isSmallDevice ? 28 : 32} weight="fill" />
          </View>
        </AnimatedEntry>

        {/* GIF Animation */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../../assets/animations/data-analysis.gif')}
            style={{ width: GIF_WIDTH, height: GIF_HEIGHT }}
            resizeMode="contain"
          />
        </View>

        {/* Period Selector */}
        <AnimatedEntry index={1}>
          <PeriodSelector
            options={periodOptions}
            selected={selectedPeriod}
            onSelect={onPeriodChange}
          />
        </AnimatedEntry>

        {/* Error State */}
        {error && (
          <View style={styles.errorContainer}>
            <Warning color={colors.error.main} size={24} weight="fill" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Summary Cards */}
        {summary.count > 0 && (
          <AnimatedEntry index={2}>
            <View style={styles.summarySection}>
              <SummaryCard
                label="Maksimum"
                value={summary.max}
                unit="V"
                color={colors.success.main}
                icon={<TrendUp color={colors.success.main} size={isSmallDevice ? 20 : 24} weight="fill" />}
              />
              <SummaryCard
                label="Ortalama"
                value={summary.avg}
                unit="V"
                color={colors.primary.main}
                icon={<Lightning color={colors.primary.main} size={isSmallDevice ? 20 : 24} weight="fill" />}
              />
              <SummaryCard
                label="Minimum"
                value={summary.min}
                unit="V"
                color={colors.warning.main}
                icon={<TrendDown color={colors.warning.main} size={isSmallDevice ? 20 : 24} weight="fill" />}
              />
            </View>
          </AnimatedEntry>
        )}

        {/* Chart Section */}
        {stats.length > 0 && (
          <AnimatedEntry index={3}>
            <StatsChart data={stats} period={selectedPeriod} />
          </AnimatedEntry>
        )}

        {/* Stats List */}
        <AnimatedEntry index={4}>
          <View style={styles.statsSection}>
            <View style={styles.sectionHeader}>
              <ChartBar color={colors.neutral.text} size={22} weight="bold" />
              <Text style={styles.sectionTitle}>Detaylı Veriler</Text>
              <Text style={styles.statsCount}>{stats.length} kayıt</Text>
            </View>

            {/* ... rest of the list ... */}
            {stats.length > 0 ? (
              <>
                {/* Items Per Page Selector */}
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 12, gap: 8 }}>
                  {[5, 10, 20].map(num => (
                    <TouchableOpacity
                      key={num}
                      onPress={() => setItemsPerPage(num)}
                      style={{
                        paddingVertical: 4,
                        paddingHorizontal: 12,
                        borderRadius: 16,
                        backgroundColor: itemsPerPage === num ? colors.primary.main : colors.neutral.surface,
                        borderWidth: 1,
                        borderColor: itemsPerPage === num ? colors.primary.main : colors.neutral.border
                      }}
                    >
                      <Text style={{ 
                        fontSize: 12, 
                        fontWeight: '600',
                        color: itemsPerPage === num ? '#FFF' : colors.neutral.text 
                      }}>
                        {num}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {paginatedStats.map((item) => (
                  <StatItem
                    key={item.id}
                    label={item.label}
                    avgVoltage={item.avgVoltageFormatted}
                    maxVoltage={item.maxVoltageFormatted}
                    minVoltage={item.minVoltageFormatted}
                    measurementCount={item.measurementCount}
                  />
                ))}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 16, gap: 20 }}>
                    <TouchableOpacity 
                      onPress={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      style={{ padding: 8, opacity: currentPage === 1 ? 0.5 : 1 }}
                    >
                      <CaretLeft size={24} color={colors.primary.main} weight="bold" />
                    </TouchableOpacity>
                    
                    <Text style={{ fontSize: 14, fontWeight: '600', color: colors.neutral.text }}>
                      Sayfa {currentPage} / {totalPages}
                    </Text>

                    <TouchableOpacity 
                      onPress={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      style={{ padding: 8, opacity: currentPage === totalPages ? 0.5 : 1 }}
                    >
                      <CaretRight size={24} color={colors.primary.main} weight="bold" />
                    </TouchableOpacity>
                  </View>
                )}
              </>
            ) : (
              <View style={styles.emptyContainer}>
                <Info color={colors.neutral.disabled} size={48} weight="light" />
                <Text style={styles.emptyText}>
                  Bu dönem için veri bulunmuyor.{'\n'}
                  Farklı bir dönem seçmeyi deneyin.
                </Text>
              </View>
            )}
          </View>
        </AnimatedEntry>
      </ScrollView>
    </SafeAreaView>
  );
};

export default memo(StatsScreen);
