/**
 * Efficiency Coach Modal - Performance Optimization
 */

import React from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  X, 
  TrendUp, 
  Lightbulb, 
  Check, 
  CalendarCheck 
} from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const RecommendationItem = ({ text, impact }) => (
  <View style={styles.recItem}>
    <View style={styles.checkCircle}>
      <Check size={16} color={colors.neutral.white} weight="bold" />
    </View>
    <View style={styles.recContent}>
      <Text style={styles.recText}>{text}</Text>
      <Text style={[styles.recImpact, { color: impact === 'high' ? colors.success.main : colors.warning.main }]}>
        {impact === 'high' ? 'Yüksek Etki (+%15)' : 'Orta Etki (+%5)'}
      </Text>
    </View>
  </View>
);

const EfficiencyCoachModal = ({ visible, onClose }) => {
  // Mock Data
  const score = 84;
  const grade = 'B+';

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
            <TrendUp size={24} color={colors.success.main} weight="fill" />
            <Text style={styles.headerTitle}>Verimlilik Koçu</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color={colors.neutral.text} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Score Card */}
          <View style={styles.scoreCard}>
            <View style={styles.scoreLeft}>
              <Text style={styles.scoreLabel}>Verimlilik Puanı</Text>
              <Text style={styles.scoreValue}>{score}/100</Text>
              <Text style={styles.scoreDesc}>
                Sisteminiz beklentilerin üzerinde performans gösteriyor.
              </Text>
            </View>
            <View style={styles.gradeCircle}>
              <Text style={styles.gradeText}>{grade}</Text>
            </View>
          </View>

          {/* Coach Analysis */}
          <View style={styles.analysisBox}>
            <View style={styles.analysisHeader}>
              <Lightbulb size={20} color={colors.warning.main} weight="fill" />
              <Text style={styles.analysisTitle}>Koçun Yorumu</Text>
            </View>
            <Text style={styles.analysisText}>
              "Harika iş! Öğle saatlerindeki üretiminiz maksimum seviyede. 
              Ancak sabah 08:00-09:00 arası gölgelenme kaynaklı %12'lik bir kayıp tespit ettim. 
              Doğu cephesindeki ağaçları kontrol etmenizi öneririm."
            </Text>
          </View>

          {/* Action Plan */}
          <Text style={styles.sectionTitle}>İyileştirme Planı</Text>
          <View style={styles.recList}>
            <RecommendationItem 
              text="Panel yüzeyini temizleyin (Tozlanma tespit edildi)" 
              impact="high" 
            />
            <RecommendationItem 
              text="İnverter fan filtrelerini kontrol edin" 
              impact="medium" 
            />
            <RecommendationItem 
              text="Kablolarda gevşeklik kontrolü yapın" 
              impact="medium" 
            />
          </View>

          {/* Long Term Strategy */}
          <View style={styles.strategyCard}>
            <CalendarCheck size={32} color={colors.primary.main} weight="duotone" />
            <View style={styles.strategyContent}>
              <Text style={styles.strategyTitle}>Uzun Vadeli Hedef</Text>
              <Text style={styles.strategyDesc}>
                Bu performansı korursanız, yıllık 1.2 MWh üretim hedefinize 
                Kasım ayında ulaşacaksınız.
              </Text>
            </View>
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
  scoreCard: {
    backgroundColor: colors.neutral.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...shadows.sm,
    borderLeftWidth: 4,
    borderLeftColor: colors.success.main,
  },
  scoreLeft: {
    flex: 1,
    marginRight: spacing.md,
  },
  scoreLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.neutral.text,
    marginBottom: 8,
  },
  scoreDesc: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.textSecondary,
    lineHeight: 18,
  },
  gradeCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.success.light,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.success.main,
  },
  gradeText: {
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    color: colors.success.main,
  },
  analysisBox: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)', // Warning light opacity
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  analysisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  analysisTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.warning.dark,
  },
  analysisText: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.text,
    lineHeight: 24,
    fontStyle: 'italic',
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
    marginBottom: spacing.md,
  },
  recList: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  recItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.success.main,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  recContent: {
    flex: 1,
  },
  recText: {
    fontSize: typography.fontSize.md,
    color: colors.neutral.text,
    marginBottom: 2,
    fontWeight: '500',
  },
  recImpact: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  strategyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary.light,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  strategyContent: {
    flex: 1,
  },
  strategyTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.primary.dark,
    marginBottom: 4,
  },
  strategyDesc: {
    fontSize: typography.fontSize.sm,
    color: colors.primary.dark,
    lineHeight: 18,
  },
});

export default EfficiencyCoachModal;
