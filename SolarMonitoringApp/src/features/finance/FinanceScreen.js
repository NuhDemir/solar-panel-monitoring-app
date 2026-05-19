/**
 * FinanceScreen - ROI & Savings Tracker
 * Displays financial performance of the solar system.
 */

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  CaretLeft, 
  CurrencyCircleDollar, 
  TrendUp, 
  CalendarCheck,
  Percent
} from 'phosphor-react-native';

import { useFinance } from './hooks/useFinance';
import { styles } from './Finance.styles';
import { colors, spacing } from '../../core/theme';

const FinanceScreen = ({ navigation }) => {
  const { 
    loading, 
    systemCost, 
    unitPrice, 
    totalSavings, 
    monthlySavings, 
    roiPercentage, 
    breakEvenDate,
    updateSettings 
  } = useFinance();

  // Local state for inputs
  const [costInput, setCostInput] = useState('');
  const [priceInput, setPriceInput] = useState('');

  // Sync inputs with hook state when loaded
  useEffect(() => {
    if (!loading) {
      setCostInput(systemCost.toString());
      setPriceInput(unitPrice.toString());
    }
  }, [loading, systemCost, unitPrice]);

  const handleSave = () => {
    updateSettings(costInput, priceInput);
    Alert.alert("Başarılı", "Finansal ayarlar başarıyla güncellendi.");
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary.main} />
      </View>
    );
  }

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('tr-TR', { 
      style: 'currency', 
      currency: 'TRY',
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ padding: spacing.xs, marginRight: spacing.sm }}
            >
              <CaretLeft size={24} color={colors.primary.dark} weight="bold" />
            </TouchableOpacity>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Finansal Takip</Text>
              <Text style={styles.subtitle}>Yatırım Dönüşü ve Tasarruf</Text>
            </View>
            <CurrencyCircleDollar size={32} color={colors.primary.main} weight="fill" />
          </View>

          {/* Highlight Card: Total Savings */}
          <View style={styles.highlightCard}>
            <View style={styles.highlightRow}>
              <View>
                <Text style={styles.highlightTitle}>TOPLAM TASARRUF</Text>
                <Text style={styles.highlightValue}>
                  {formatCurrency(totalSavings)}
                </Text>
              </View>
              <View style={styles.trendContainer}>
                <TrendUp size={16} color="white" weight="bold" />
                <Text style={styles.trendText}>Aktif</Text>
              </View>
            </View>
            <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: spacing.sm, fontSize: 12 }}>
               * Güncel birim fiyat ({unitPrice} TL) üzerinden hesaplanmıştır.
            </Text>
          </View>

          {/* Key Metrics Grid */}
          <View style={styles.grid}>
            <View style={styles.statCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                 <CalendarCheck size={18} color={colors.success.main} weight="fill" />
                 <Text style={styles.statLabel}>Bu Ay</Text>
              </View>
              <Text style={styles.statValue}>
                {formatCurrency(monthlySavings)}
              </Text>
              <Text style={styles.statUnit}>Tahmini Tasarruf</Text>
            </View>
            
            <View style={styles.statCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                 <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.warning.main }}>₺</Text>
                 <Text style={styles.statLabel}>Birim Fiyat</Text>
              </View>
              <Text style={styles.statValue}>
                {unitPrice}
              </Text>
              <Text style={styles.statUnit}>TL / kWh</Text>
            </View>
          </View>

          {/* ROI Progress */}
          <View style={styles.section}>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
                <Text style={{ fontWeight: '700', color: colors.primary.dark }}>Amortisman Durumu</Text>
                <Text style={{ fontWeight: '800', color: colors.success.main }}>%{roiPercentage.toFixed(1)}</Text>
             </View>
             
             <View style={styles.track}>
               <View style={[styles.fill, { width: `${roiPercentage}%` }]} />
             </View>
             
             <View style={styles.progressLabels}>
                <Text style={styles.progressText}>Yatırım: {formatCurrency(systemCost)}</Text>
                <Text style={styles.progressText}>Kalan: {formatCurrency(Math.max(0, systemCost - totalSavings))}</Text>
             </View>

             <View style={{ marginTop: spacing.md, padding: spacing.sm, backgroundColor: colors.neutral.background, borderRadius: 8 }}>
                <Text style={{ color: colors.neutral.text, fontSize: 13, textAlign: 'center' }}>
                   tahmini başa baş noktası: <Text style={{ fontWeight: 'bold', color: colors.primary.main }}>{formatDate(breakEvenDate)}</Text>
                </Text>
             </View>
          </View>

          {/* Settings Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ayarlar</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Sistem Maliyeti</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={costInput}
                  onChangeText={setCostInput}
                  keyboardType="numeric"
                  placeholder="0"
                />
                <Text style={styles.inputSuffix}>TL</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Elektrik Birim Fiyatı</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={priceInput}
                  onChangeText={setPriceInput}
                  keyboardType="numeric"
                  placeholder="0.0"
                />
                <Text style={styles.inputSuffix}>TL</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Güncelle</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default FinanceScreen;
