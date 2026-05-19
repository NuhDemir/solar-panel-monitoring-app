/**
 * MainVoltageCard Component - Primary voltage display card
 * Premium Modern Design with Gradient & Circular Progress
 */

import React, { memo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { Lightning } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';

const { width } = Dimensions.get('window');
const CARD_HEIGHT = 160;
const CIRCLE_SIZE = 100;
const STROKE_WIDTH = 8;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * MainVoltageCard component
 * @param {number} voltage - Current voltage
 * @param {number} expectedVoltage - Expected voltage
 */
const MainVoltageCard = ({ voltage = 0, expectedVoltage = 0 }) => {
  // Calculate percentage based on expected voltage (or 20V default max if 0)
  const maxRef = expectedVoltage > 0 ? expectedVoltage : 24;
  const percentage = Math.min(Math.max((voltage / maxRef) * 100, 0), 100);
  const strokeDashoffset = CIRCUMFERENCE - (percentage / 100) * CIRCUMFERENCE;

  return (
    <LinearGradient
      colors={[colors.primary.main, colors.primary.dark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.contentContainer}>
        {/* Left: Text Info */}
        <View style={styles.textColumn}>
          <View style={styles.headerRow}>
            <View style={styles.iconBadge}>
              <Lightning weight="fill" color={colors.primary.main} size={16} />
            </View>
            <Text style={styles.label}>Panel Gerilimi</Text>
          </View>
          
          <View style={styles.valueContainer}>
            <Text style={styles.voltageValue}>
              {voltage.toFixed(2)}
            </Text>
            <Text style={styles.unit}>V</Text>
          </View>

          <View style={styles.footerRow}>
             <Text style={styles.expectedLabel}>Beklenen:</Text>
             <Text style={styles.expectedValue}>{expectedVoltage.toFixed(1)}V</Text>
          </View>
        </View>

        {/* Right: Circular Progress */}
        <View style={styles.chartContainer}>
           <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
             <Defs>
                <SvgGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#fff" stopOpacity="0.4" />
                    <Stop offset="1" stopColor="#fff" stopOpacity="1" />
                </SvgGradient>
             </Defs>
             {/* Track */}
             <Circle
               stroke="rgba(255, 255, 255, 0.15)"
               fill="none"
               cx={CIRCLE_SIZE / 2}
               cy={CIRCLE_SIZE / 2}
               r={RADIUS}
               strokeWidth={STROKE_WIDTH}
             />
             {/* Progress */}
             <Circle
               stroke="url(#grad)"
               fill="none"
               cx={CIRCLE_SIZE / 2}
               cy={CIRCLE_SIZE / 2}
               r={RADIUS}
               strokeWidth={STROKE_WIDTH}
               strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
               strokeDashoffset={strokeDashoffset}
               strokeLinecap="round"
               transform={`rotate(-90 ${CIRCLE_SIZE / 2} ${CIRCLE_SIZE / 2})`}
             />
             {/* Inner Text */}
             <View style={styles.innerCircle}>
               
             </View>
           </Svg>
           {/* Absolute View to center text inside SVG */}
           <View style={styles.absoluteCenter}>
             <Text style={styles.percentageText}>{Math.round(percentage)}%</Text>
             <Text style={styles.percentageLabel}>Kapasite</Text>
           </View>
        </View>
      </View>

      {/* Background Decorative Circles */}
      <View style={styles.decoCircle1} />
      <View style={styles.decoCircle2} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    borderRadius: 24,
    marginBottom: spacing.md,
    minHeight: CARD_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
    ...shadows.lg,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  textColumn: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  iconBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 4,
    borderRadius: 8,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: spacing.md,
  },
  voltageValue: {
    fontSize: 42,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 48,
  },
  unit: {
    fontSize: typography.fontSize.xl,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 6,
    marginLeft: 4,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  expectedLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginRight: 4,
  },
  expectedValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  chartContainer: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  absoluteCenter: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  percentageLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
  },
  // Decorations
  decoCircle1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  decoCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.05)',
  }
});

export default memo(MainVoltageCard);
