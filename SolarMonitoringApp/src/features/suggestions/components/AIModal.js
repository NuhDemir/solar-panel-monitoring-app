/**
 * AIModal - Modal for displaying AI recommendations
 * Atomic Design: Organism
 * 
 * Features:
 * - Expandable text with "Read More" functionality
 * - Smooth animations
 * - ScrollView for long content
 */

import React, { memo, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  TouchableOpacity, 
  ActivityIndicator, 
  StyleSheet,
  ScrollView,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager
} from 'react-native';
import { Robot, X, Sparkle, Warning, CaretDown, CaretUp } from 'phosphor-react-native';
import { colors, spacing, borderRadius, typography } from '../../../core/theme';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Character limit for truncation (show "read more" after this)
const CHAR_LIMIT = 250;

/**
 * ExpandableText component - Shows truncated text with expand option
 */
const ExpandableText = ({ text }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = text && text.length > CHAR_LIMIT;
  
  const toggleExpand = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(!isExpanded);
  }, [isExpanded]);

  // Get display text
  const displayText = shouldTruncate && !isExpanded 
    ? text.substring(0, CHAR_LIMIT) + '...'
    : text;

  return (
    <View>
      <Text style={styles.recommendationText}>{displayText}</Text>
      
      {shouldTruncate && (
        <TouchableOpacity 
          style={styles.expandButton} 
          onPress={toggleExpand}
          activeOpacity={0.7}
        >
          {isExpanded ? (
            <>
              <CaretUp size={16} color={colors.ai.main} weight="bold" />
              <Text style={styles.expandButtonText}>Daha az göster</Text>
            </>
          ) : (
            <>
              <CaretDown size={16} color={colors.ai.main} weight="bold" />
              <Text style={styles.expandButtonText}>Devamını oku</Text>
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

/**
 * AIModal component
 * @param {boolean} visible - Modal visibility
 * @param {boolean} loading - Loading state
 * @param {string} recommendation - AI recommendation text
 * @param {string} error - Error message
 * @param {Function} onClose - Close handler
 */
const AIModal = ({ visible, loading, recommendation, error, onClose }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Robot color={colors.ai.main} size={28} weight="fill" />
              <Text style={styles.title}>AI Öneri</Text>
            </View>
            <TouchableOpacity 
              onPress={onClose}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <X color={colors.neutral.textSecondary} size={24} />
            </TouchableOpacity>
          </View>
          
          {/* Body - Scrollable for long content */}
          <ScrollView 
            style={styles.bodyScroll}
            contentContainerStyle={styles.body}
            showsVerticalScrollIndicator={false}
          >
            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.ai.main} />
                <Text style={styles.loadingText}>Gemini AI analiz ediyor...</Text>
                <Text style={styles.loadingSubtext}>Bu işlem birkaç saniye sürebilir</Text>
              </View>
            )}
            
            {!loading && recommendation && (
              <View style={styles.resultContainer}>
                <View style={styles.resultHeader}>
                  <Sparkle color={colors.ai.main} size={20} weight="fill" />
                  <Text style={styles.resultLabel}>AI Tavsiyesi</Text>
                </View>
                <ExpandableText text={recommendation} />
              </View>
            )}
            
            {!loading && error && (
              <View style={styles.errorContainer}>
                <Warning color={colors.error.main} size={24} weight="fill" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}
          </ScrollView>
          
          {/* Close Button */}
          <TouchableOpacity 
            style={styles.closeButton} 
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={styles.closeText}>Kapat</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.screenPadding,
  },
  content: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.xl,
    width: '100%',
    maxHeight: '80%',
    padding: spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.extrabold,
    color: colors.ai.main,
  },
  bodyScroll: {
    maxHeight: 350,
  },
  body: {
    minHeight: 120,
    paddingBottom: spacing.sm,
  },
  loadingContainer: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xxl,
  },
  loadingText: {
    color: colors.ai.main,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
  },
  loadingSubtext: {
    color: colors.neutral.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  resultContainer: {
    backgroundColor: colors.ai.light,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  resultLabel: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.ai.main,
  },
  recommendationText: {
    fontSize: typography.fontSize.md,
    lineHeight: 24,
    color: colors.neutral.text,
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    alignSelf: 'flex-start',
  },
  expandButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.ai.main,
  },
  errorContainer: {
    backgroundColor: colors.error.light,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  errorText: {
    color: colors.error.main,
    fontSize: typography.fontSize.md,
    flex: 1,
  },
  closeButton: {
    backgroundColor: colors.ai.main,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  closeText: {
    color: colors.neutral.white,
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.md,
  },
});

export default memo(AIModal);
