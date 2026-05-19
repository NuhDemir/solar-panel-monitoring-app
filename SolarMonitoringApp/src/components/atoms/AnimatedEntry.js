/**
 * AnimatedEntry - Staggered entry animation using React Native's built-in Animated API
 * No external dependencies required - works with any React Native version
 */

import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

const AnimatedEntry = ({ children, index = 0, delay = 80 }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    const staggerDelay = index * delay;
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: staggerDelay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 400,
        delay: staggerDelay,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, delay, fadeAnim, translateY]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY }],
      }}
    >
      {children}
    </Animated.View>
  );
};

export default AnimatedEntry;
