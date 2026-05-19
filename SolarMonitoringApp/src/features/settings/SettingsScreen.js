/**
 * SettingsScreen - Pure UI Component
 * Single Responsibility: Rendering only - receives all data via useSettings hook
 */

import React, { memo } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  RefreshControl,
  ActivityIndicator,
  Switch,
  TouchableOpacity,
  Linking,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Gear, 
  Heart, 
  CheckCircle,
  Warning,
  XCircle,
  Info,
  Sun,
  Bell,
  Globe,
  Envelope,
  CaretRight
} from 'phosphor-react-native';

import { useSettings } from './hooks/useSettings';
import { HealthStatusItem } from './components';
import { AnimatedEntry } from '../../components';
import { styles } from './Settings.styles';
import { colors } from '../../core/theme';

// Status icon mapping
const STATUS_ICONS = {
  'check-circle': CheckCircle,
  'warning': Warning,
  'x-circle': XCircle,
  'info': Info,
};

/**
 * SettingsScreen component
 * Displays system health and app settings
 */
const SettingsScreen = () => {
  // Get all data and handlers from hook
  const {
    healthItems,
    systemStatus,
    loading,
    refreshing,
    error,
    onRefresh,
    notificationsEnabled,
    toggleNotifications
  } = useSettings();

  // Handlers
  const handleSupport = (type) => {
    if (type === 'mail') Linking.openURL('mailto:support@solarmonitor.com').catch(() => {});
    if (type === 'web') Linking.openURL('https://solarmonitor.com/help').catch(() => {});
  };

  // Get status icon and color
  const StatusIcon = STATUS_ICONS[systemStatus.icon] || Info;
  const getStatusColor = (colorName) => {
    const colorMap = {
      success: colors.success,
      warning: colors.warning,
      error: colors.error,
      neutral: { main: colors.neutral.textSecondary, light: colors.neutral.border },
    };
    return colorMap[colorName] || colorMap.neutral;
  };
  const statusColor = getStatusColor(systemStatus.color);

  // Loading state
  if (loading && healthItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary.main} />
          <Text style={styles.loadingText}>Sistem durumu kontrol ediliyor...</Text>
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
            <View>
              <Text style={styles.title}>Ayarlar</Text>
              <Text style={styles.subtitle}>Sistem Durumu</Text>
            </View>
            <Gear color={colors.primary.main} size={32} weight="fill" />
          </View>
        </AnimatedEntry>

        {/* GIF Animation */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../../assets/animations/system-config.gif')}
            style={styles.illustration}
            resizeMode="contain"
          />
        </View>

        {/* Error */}
        {error && (
          <View style={styles.errorContainer}>
            <Warning color={colors.error.main} size={20} weight="bold" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* System Status Card */}
        <AnimatedEntry index={1}>
          <View style={[styles.systemStatusCard, { backgroundColor: statusColor.light }]}>
            <StatusIcon color={statusColor.main} size={32} weight="fill" />
            <View style={styles.systemStatusContent}>
              <Text style={styles.systemStatusLabel}>Genel Durum</Text>
              <Text style={[styles.systemStatusValue, { color: statusColor.main }]}>
                {systemStatus.label}
              </Text>
            </View>
          </View>
        </AnimatedEntry>

        {/* Preferences */}
        <AnimatedEntry index={2}>
          <View style={styles.sectionHeader}>
              <Gear color={colors.neutral.text} size={22} weight="fill" />
              <Text style={styles.sectionTitle}>Uygulama Tercihleri</Text>
          </View>
          
          <View style={styles.card}>
              <View style={styles.preferenceRow}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <Bell size={24} color={colors.primary.main} weight={notificationsEnabled ? 'fill' : 'regular'} />
                      <View>
                          <Text style={styles.prefTitle}>Bildirimler</Text>
                          <Text style={styles.prefSubtitle}>Kritik uyarılar için anlık bildirim</Text>
                      </View>
                  </View>
                  <Switch 
                      value={notificationsEnabled}
                      onValueChange={toggleNotifications}
                      trackColor={{ false: colors.neutral.border, true: colors.primary.main }}
                      thumbColor={'#fff'}
                  />
              </View>
          </View>
        </AnimatedEntry>

        {/* Support */}
        <AnimatedEntry index={3}>
          <View style={styles.sectionHeader}>
              <Info color={colors.neutral.text} size={22} weight="fill" />
              <Text style={styles.sectionTitle}>Destek</Text>
          </View>

          <View style={styles.card}>
              <TouchableOpacity style={styles.supportButton} onPress={() => handleSupport('web')} activeOpacity={0.7}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Globe size={24} color={colors.primary.main} />
                    <Text style={styles.prefTitle}>Yardım Merkezi</Text>
                </View>
                <CaretRight size={20} color={colors.neutral.textSecondary} />
              </TouchableOpacity>
              
              <View style={styles.divider} />

              <TouchableOpacity style={styles.supportButton} onPress={() => handleSupport('mail')} activeOpacity={0.7}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Envelope size={24} color={colors.primary.main} />
                    <Text style={styles.prefTitle}>Bize Ulaşın</Text>
                </View>
                <CaretRight size={20} color={colors.neutral.textSecondary} />
              </TouchableOpacity>
          </View>
        </AnimatedEntry>

        {/* Health Items Section */}
        <AnimatedEntry index={4}>
          <View style={styles.sectionHeader}>
            <Heart color={colors.error.main} size={22} weight="fill" />
            <Text style={styles.sectionTitle}>Sistem Sağlığı</Text>
          </View>

          <View style={styles.healthList}>
            {healthItems.map((item) => (
              <HealthStatusItem
                key={item.id}
                label={item.label}
                value={item.value}
                status={item.status}
                icon={item.icon}
              />
            ))}
          </View>
        </AnimatedEntry>

        {/* App Info */}
        <AnimatedEntry index={5}>
          <View style={styles.appInfoSection}>
            <Sun color={colors.warning.main} size={48} weight="fill" />
            <Text style={styles.appName}>Solar Panel Monitoring</Text>
            <Text style={styles.appVersion}>Versiyon 1.0.0</Text>
            <Text style={styles.appDescription}>
              Arduino tabanlı güneş paneli izleme sistemi.{'\n'}
              Gerçek zamanlı voltaj takibi ve AI önerileri.
            </Text>
          </View>
        </AnimatedEntry>
      </ScrollView>
    </SafeAreaView>
  );
};

export default memo(SettingsScreen);
