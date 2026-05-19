/**
 * System Engineer Modal - Detailed Technical Diagnostics
 */

import React from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  ActivityIndicator,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  X, 
  Stethoscope, 
  CheckCircle, 
  Warning, 
  Lightning, 
  Thermometer, 
  cpu, 
  Plugs 
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';
import { useAiDiagnostics } from '../hooks/useAiDiagnostics';

const ICONS = {
  voltage_check: Lightning,
  panel_temp: Thermometer,
  inverter: Stethoscope, // using Stethoscope as CPU fallback or similar
  grid_conn: Plugs,
};

const DiagnosticCard = ({ item }) => {
  const isHealthy = item.status === 'healthy';
  const statusColor = isHealthy ? colors.success.main : colors.warning.main;
  const bgColor = isHealthy ? colors.success.light : colors.warning.light;
  const Icon = ICONS[item.id] || Stethoscope;
  const StatusIcon = isHealthy ? CheckCircle : Warning;

  return (
    <View style={styles.card}>
      <View style={[styles.iconBox, { backgroundColor: bgColor }]}>
        <Icon size={24} color={statusColor} weight="fill" />
      </View>
      
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.label}</Text>
          <StatusIcon size={18} color={statusColor} weight="bold" />
        </View>
        <Text style={styles.cardMessage}>{item.message}</Text>
        
        {/* Technical Details (Mock) */}
        <View style={styles.techDetails}>
          <Text style={styles.techText}>
            {item.id === 'voltage_check' && 'V_diff: 0.12V • Thd: <1%'}
            {item.id === 'panel_temp' && 'T_avg: 24.5°C • Hotspot: None'}
            {item.id === 'inverter' && 'Eff: 98.2% • Load: 45%'}
            {item.id === 'grid_conn' && 'Freq: 50.02Hz • V_grid: 220V'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const SystemEngineerModal = ({ visible, onClose }) => {
  const { diagnostics, loading, refresh } = useAiDiagnostics();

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
            <Stethoscope size={24} color={colors.primary.main} weight="fill" />
            <Text style={styles.headerTitle}>Sistem Mühendisi</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color={colors.neutral.text} />
          </TouchableOpacity>
        </View>

        {/* Action Bar */}
        <View style={styles.actionBar}>
          <Text style={styles.lastScan}>Son Tarama: Az önce</Text>
          <TouchableOpacity 
            style={[styles.scanButton, loading && styles.scanButtonDisabled]}
            onPress={refresh}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={colors.neutral.white} />
            ) : (
              <Text style={styles.scanButtonText}>Yeniden Tara</Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.sectionTitle}>Teşhis Sonuçları</Text>
          <Text style={styles.sectionDesc}>
            Yapay zeka algoritmaları sisteminizi 12 farklı parametrede analiz etti.
          </Text>

          <View style={styles.list}>
            {diagnostics.map((item, index) => (
              <DiagnosticCard key={index} item={item} />
            ))}
          </View>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Mühendis Notu</Text>
            <Text style={styles.infoText}>
              Sistem genel olarak stabil görünüyor. Voltaj dalgalanmaları normal sınırlar içerisinde. 
              İnverter verimliliği %98 üzerinde seyrediyor. Bir sonraki bakım zamanı: 15 Gün.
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
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.neutral.surface,
    ...shadows.sm,
  },
  lastScan: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
  },
  scanButton: {
    backgroundColor: colors.primary.main,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    minWidth: 100,
  },
  scanButtonDisabled: {
    opacity: 0.7,
  },
  scanButtonText: {
    color: colors.neutral.white,
    fontWeight: 'bold',
    fontSize: typography.fontSize.sm,
  },
  scrollContent: {
    padding: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  list: {
    gap: spacing.md,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  cardMessage: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: 8,
    lineHeight: 18,
  },
  techDetails: {
    backgroundColor: colors.neutral.background,
    padding: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  techText: {
    fontSize: 10,
    fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }),
    color: colors.neutral.textSecondary,
  },
  infoBox: {
    marginTop: spacing.xl,
    backgroundColor: colors.primary.light,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary.main,
  },
  infoTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary.dark,
    marginBottom: 4,
  },
  infoText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary.dark,
    lineHeight: 20,
  },
});

export default SystemEngineerModal;
