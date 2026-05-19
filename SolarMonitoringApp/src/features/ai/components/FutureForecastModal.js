/**
 * Future Forecast Modal - What-If Scenarios & Simulation
 */

import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  X, 
  Lightning, 
  Sliders, 
  ArrowRight,
  Sun,
  Cloud,
  TrendUp
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const ScenarioControl = ({ label, value, onIncrease, onDecrease, unit = '' }) => (
  <View style={styles.controlRow}>
    <Text style={styles.controlLabel}>{label}</Text>
    <View style={styles.controlInput}>
      <TouchableOpacity onPress={onDecrease} style={styles.controlBtn}>
        <Text style={styles.controlBtnText}>-</Text>
      </TouchableOpacity>
      <Text style={styles.controlValue}>{value}{unit}</Text>
      <TouchableOpacity onPress={onIncrease} style={styles.controlBtn}>
        <Text style={styles.controlBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const FutureForecastModal = ({ visible, onClose }) => {
  const [extraPanels, setExtraPanels] = useState(0);
  const [panelCleaning, setPanelCleaning] = useState(false);
  const [projectedProduction, setProjectedProduction] = useState(24.5); // Baseline
  const [baseline] = useState(24.5);

  // Simple Simulation Logic
  useEffect(() => {
    let increase = 0;
    
    // Each panel adds ~10% (mock)
    increase += (extraPanels * 10);
    
    // Cleaning adds 5%
    if (panelCleaning) increase += 5;

    const newProduction = baseline * (1 + increase / 100);
    setProjectedProduction(newProduction);
  }, [extraPanels, panelCleaning, baseline]);

  const increasePercent = (((projectedProduction - baseline) / baseline) * 100).toFixed(0);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <Lightning size={24} color={colors.warning.main} weight="fill" />
            <Text style={styles.headerTitle}>Gelecek Simülasyonu</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color={colors.neutral.text} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <Text style={styles.sectionDesc}>
            Farklı senaryoların üretim üzerindeki etkisini simüle edin.
          </Text>

          {/* Controls */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Sliders size={20} color={colors.primary.main} weight="bold" />
              <Text style={styles.cardTitle}>Senaryo Parametreleri</Text>
            </View>

            <ScenarioControl 
              label="Ekstra Panel Ekle" 
              value={extraPanels} 
              onDecrease={() => setExtraPanels(Math.max(0, extraPanels - 1))}
              onIncrease={() => setExtraPanels(Math.min(10, extraPanels + 1))}
              unit=" Adet"
            />
            
            <View style={styles.divider} />

            <View style={styles.controlRow}>
              <Text style={styles.controlLabel}>Panel Temizliği Yapıldı</Text>
              <Switch 
                value={panelCleaning} 
                onValueChange={setPanelCleaning}
                trackColor={{ false: colors.neutral.border, true: colors.success.light }}
                thumbColor={panelCleaning ? colors.success.main : colors.neutral.textSecondary}
              />
            </View>
          </View>

          {/* Results */}
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Tahmini Günlük Üretim</Text>
            
            <View style={styles.comparisonRow}>
              <View>
                <Text style={styles.compLabel}>Şu An</Text>
                <Text style={styles.compValue}>{baseline} kWh</Text>
              </View>
              
              <ArrowRight size={24} color={colors.neutral.textSecondary} weight="bold" />
              
              <View>
                <Text style={styles.compLabel}>Simülasyon</Text>
                <Text style={[styles.compValue, { color: colors.warning.main }]}>
                  {projectedProduction.toFixed(1)} kWh
                </Text>
              </View>
            </View>

            {parseInt(increasePercent) > 0 && (
              <View style={styles.impactBadge}>
                <TrendUp size={16} color={colors.success.main} weight="bold" />
                <Text style={styles.impactText}>
                  performansta %{increasePercent} artış bekleniyor
                </Text>
              </View>
            )}
          </View>

          {/* Weather Context */}
          <View style={styles.contextBox}>
            <View style={styles.contextHeader}>
              <Sun size={20} color={colors.warning.main} weight="fill" />
              <Text style={styles.contextTitle}>Yapay Zeka Öngörüsü</Text>
            </View>
            <Text style={styles.contextText}>
              Önümüzdeki hafta güneşlenme süresinin %15 artması bekleniyor. 
              Eğer 2 adet ekstra panel eklerseniz, yatırım geri dönüş süreniz 
              tahmini olarak 3.2 yıl olacaktır.
            </Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.border,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  closeButton: {
    padding: 4,
  },
  scrollContent: {
    padding: spacing.md,
  },
  sectionDesc: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  card: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
    marginBottom: spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.neutral.text,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  controlLabel: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.text,
  },
  controlInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  controlBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.neutral.background,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary.main,
    marginTop: -2,
  },
  controlValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.neutral.text,
    minWidth: 40,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral.border,
    marginVertical: spacing.md,
  },
  resultCard: {
    backgroundColor: colors.neutral.surface, // or a slight gradient logic if supported
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.warning.light,
  },
  resultTitle: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    width: '100%',
    marginBottom: spacing.md,
  },
  compLabel: {
    fontSize: 12,
    color: colors.neutral.textSecondary,
    marginBottom: 4,
    textAlign: 'center',
  },
  compValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.neutral.text,
    textAlign: 'center',
  },
  impactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success.light,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    gap: 6,
  },
  impactText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.success.main,
  },
  contextBox: {
    backgroundColor: colors.neutral.background,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning.main,
  },
  contextHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  contextTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: 'bold',
    color: colors.warning.dark,
  },
  contextText: {
    fontSize: 12,
    color: colors.neutral.text,
    lineHeight: 18,
  },
});

export default FutureForecastModal;
