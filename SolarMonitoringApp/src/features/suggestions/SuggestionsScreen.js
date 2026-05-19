/**
 * SuggestionsScreen - Pure UI Component
 * Single Responsibility: Rendering only - receives all data via useSuggestions hook
 */

import React, { memo } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Lightbulb, 
  Robot, 
  Sparkle, 
  Warning,
  CheckCircle,
  WarningCircle,
  XCircle,
  Moon,
  Info,
  Sun,
  Cloud,
  CaretLeft
} from 'phosphor-react-native';

import { useSuggestions } from './hooks/useSuggestions';
import { RecommendationCard, AIModal } from './components';
import { AnimatedEntry } from '../../components';
import { styles } from './Suggestions.styles';
import { colors, spacing } from '../../core/theme';

// Status icon mapping
const STATUS_ICONS = {
  'check-circle': CheckCircle,
  'warning': WarningCircle,
  'x-circle': XCircle,
  'moon': Moon,
  'info': Info,
};

// Weather icon mapping
const WEATHER_ICONS = {
  'sun': Sun,
  'cloud': Cloud,
  'cloud-sun': Cloud,
};

/**
 * SuggestionsScreen component
 * Displays AI-powered and static recommendations
 */
const SuggestionsScreen = ({ navigation }) => {
  // Get all data and handlers from hook
  const {
    recommendations,
    statusInfo,
    weatherInfo,
    loading,
    refreshing,
    error,
    onRefresh,
    aiLoading,
    aiRecommendation,
    aiError,
    showAiModal,
    fetchAiRecommendation,
    closeAiModal,
  } = useSuggestions();

  // Get status icon
  const StatusIcon = STATUS_ICONS[statusInfo.icon] || Info;
  const WeatherIcon = WEATHER_ICONS[weatherInfo.icon] || Cloud;

  // Get status color
  const getStatusColor = (colorName) => {
    const colorMap = {
      success: colors.success.main,
      warning: colors.warning.main,
      error: colors.error.main,
      neutral: colors.neutral.textSecondary,
    };
    return colorMap[colorName] || colors.neutral.textSecondary;
  };

  // Loading state
  if (loading && recommendations.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary.main} />
          <Text style={styles.loadingText}>Öneriler hazırlanıyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* AI Modal */}
      <AIModal
        visible={showAiModal}
        loading={aiLoading}
        recommendation={aiRecommendation}
        error={aiError}
        onClose={closeAiModal}
      />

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
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity 
                onPress={() => navigation.goBack()} 
                style={{ padding: spacing.xs, marginRight: spacing.sm }}
              >
                <CaretLeft size={24} color={colors.neutral.text} weight="bold" />
              </TouchableOpacity>
              <View>
                <Text style={styles.title}>Öneriler</Text>
                <Text style={styles.subtitle}>Akıllı Sistem Tavsiyeleri</Text>
              </View>
            </View>
            <Lightbulb color={colors.warning.main} size={32} weight="fill" />
          </View>
        </AnimatedEntry>

        {/* GIF Animation */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../../assets/animations/no-connection.gif')}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* AI Button */}
        <AnimatedEntry index={1}>
          <TouchableOpacity
            style={styles.aiButton}
            onPress={fetchAiRecommendation}
            activeOpacity={0.8}
          >
            <Robot color="white" size={24} weight="fill" />
            <Text style={styles.aiButtonText}>AI'dan Öneri Al</Text>
            <Sparkle color="white" size={20} weight="fill" />
          </TouchableOpacity>
        </AnimatedEntry>

        {/* Error */}
        {error && (
          <View style={styles.errorContainer}>
            <Warning color={colors.error.main} size={20} weight="bold" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Status Cards */}
        <AnimatedEntry index={2}>
          <View style={styles.statusRow}>
            <View style={[styles.statusCard, { backgroundColor: colors.primary.light }]}>
              <View style={styles.statusHeader}>
                <StatusIcon color={getStatusColor(statusInfo.color)} size={20} weight="fill" />
                <Text style={styles.statusLabel}>Sistem Durumu</Text>
              </View>
              <Text style={[styles.statusValue, { color: getStatusColor(statusInfo.color) }]}>
                {statusInfo.label}
              </Text>
            </View>
          </View>
        </AnimatedEntry>

        <AnimatedEntry index={3}>
          <View style={styles.statusRow}>
            <View style={[styles.statusCard, { backgroundColor: colors.warning.light }]}>
              <View style={styles.statusHeader}>
                <WeatherIcon color={getStatusColor(weatherInfo.color)} size={20} weight="fill" />
                <Text style={styles.statusLabel}>Hava Durumu</Text>
              </View>
              <Text style={[styles.statusValue, { color: getStatusColor(weatherInfo.color) }]}>
                {weatherInfo.label}
              </Text>
            </View>
          </View>
        </AnimatedEntry>

        {/* Recommendations Section */}
        <AnimatedEntry index={4}>
          <View style={styles.sectionHeader}>
            <Lightbulb color={colors.primary.main} size={22} weight="bold" />
            <Text style={styles.sectionTitle}>
              Size Özel Öneriler ({recommendations.length})
            </Text>
          </View>

          {recommendations.length > 0 ? (
            recommendations.map((rec, index) => (
              <RecommendationCard
                key={rec.id || index}
                title={rec.title}
                message={rec.message}
                icon={rec.icon}
                priority={rec.priority}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Info color={colors.neutral.disabled} size={40} weight="light" />
              <Text style={styles.emptyText}>
                Şu an için öneri bulunmuyor.
              </Text>
            </View>
          )}
        </AnimatedEntry>

        {/* Footer */}
        <View style={styles.footer}>
          <Info color={colors.neutral.textSecondary} size={16} />
          <Text style={styles.footerText}>
            Öneriler anlık verilere göre güncellenir.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default memo(SuggestionsScreen);
