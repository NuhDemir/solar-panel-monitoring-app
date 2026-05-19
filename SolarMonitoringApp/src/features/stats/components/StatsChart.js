import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, spacing, borderRadius } from '../../../core/theme';

const StatsChart = ({ data, period }) => {
  const [containerWidth, setContainerWidth] = useState(0);

  // Measure container for responsiveness
  const onLayout = (event) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  };

  if (!data || data.length === 0) return null;

  // Process data for the chart
  const chartData = useMemo(() => {
    const labelSkip = Math.ceil(data.length / 6);
    
    return {
      labels: data.map((item, index) => {
        if (index % labelSkip === 0) return item.label;
        return ''; 
      }),
      datasets: [
        {
          data: data.map(item => item.avgVoltage || 0),
          color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`,
          strokeWidth: 2 
        }
      ]
    };
  }, [data]);

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`, // colors.neutral.textSecondary
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "4",
      strokeWidth: "2",
      stroke: colors.primary.main
    }
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      <Text style={styles.title}>Voltaj Değişimi</Text>
      
      {containerWidth > 0 ? (
        <LineChart
          data={chartData}
          width={containerWidth - (spacing.md * 2)} // Responsive width accounting for padding
          height={220}
          yAxisSuffix="V"
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          withDots={data.length < 15}
          withInnerLines={true}
          withOuterLines={false}
          withVerticalLines={false}
        />
      ) : (
        // Placeholder prevents layout junk
        <View style={{ height: 220 }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    // Shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.neutral.text,
    marginBottom: spacing.md,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    paddingRight: 40, // Avoid clipping right label
  }
});

export default StatsChart;
