import React from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { colors } from '../core/theme';

const { width } = Dimensions.get('window');

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/animations/charging-battery.gif')}
        style={styles.gif}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gif: {
    width: width * 0.8,
    height: width * 0.8,
  },
});

export default LoadingScreen;
