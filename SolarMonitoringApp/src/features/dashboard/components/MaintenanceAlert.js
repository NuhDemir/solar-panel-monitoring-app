import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Broom, CaretRight } from 'phosphor-react-native';
import { colors, spacing, shadows, borderRadius } from '../../../core/theme';

const MaintenanceAlert = ({ alerts, onPress }) => {
  // Find cleaning alert
  const cleaningAlert = alerts.find(a => 
    a.message && (a.message.toLowerCase().includes('temiz') || a.message.toLowerCase().includes('cleaning'))
  );

  if (!cleaningAlert) return null;

  return (
    <View style={styles.container}>
      <View style={styles.leftContent}>
        <View style={styles.iconContainer}>
          <Broom size={24} color="#FFF" weight="fill" />
        </View>
        <View style={styles.textContent}>
          <Text style={styles.title}>Bakım Zamanı</Text>
          <Text style={styles.message}>
            Panel verimliliği düştü. Temizlik yaparak %15'e varan artış sağlayabilirsiniz.
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.actionButton} onPress={onPress}>
        <Text style={styles.actionText}>Detay</Text>
        <CaretRight size={14} color={colors.primary.main} weight="bold" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary.light, // Light blue bg
    borderRadius: borderRadius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md, // Add spacing below
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
  },
  iconContainer: {
    backgroundColor: colors.primary.main,
    padding: 8,
    borderRadius: borderRadius.round,
  },
  textContent: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary.dark,
    marginBottom: 2,
  },
  message: {
    fontSize: 12,
    color: colors.primary.dark,
    opacity: 0.8,
    lineHeight: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: borderRadius.sm,
    gap: 4,
    marginLeft: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary.main,
  },
});

export default MaintenanceAlert;
