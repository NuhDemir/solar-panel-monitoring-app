/**
 * WelcomeScreen - App Onboarding Flow
 * Single Responsibility: Displaying multi-step onboarding animation
 * 
 * Features:
 * - 3 slides with animations (Solar, Analysis, Forecast)
 * - Animated pagination dots
 * - Slide navigation logic
 */

import React, { memo, useRef, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  Animated,
  FlatList,
  Dimensions,
  StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, Check } from 'phosphor-react-native';
import { styles } from './Welcome.styles';
import { colors } from '../../core/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Onboarding Data
const SLIDES = [
  {
    id: '1',
    title: 'Güneş Enerjisi Takibi',
    description: 'Solar panellerinizin üretimini ve anlık durumunu gerçek zamanlı izleyin.',
    animation: require('../../assets/animations/solar-energy.gif'),
  },
  {
    id: '2',
    title: 'Detaylı Analizler',
    description: 'Geçmiş verileri inceleyin, verimlilik raporlarını kontrol edin.',
    animation: require('../../assets/animations/data-analysis.gif'),
  },
  {
    id: '3',
    title: 'Geleceği Planlayın',
    description: 'Yapay zeka destekli tahminlerle enerji üretimini önceden görün.',
    animation: require('../../assets/animations/paper.gif'),
  },
];

/**
 * Slide Item Component
 */
const SlideItem = ({ item }) => {
  return (
    <View style={styles.slideContent}>
      <View style={styles.animationContainer}>
        <Image
          source={item.animation}
          style={styles.gif}
          resizeMode="contain"
        />
      </View>
      
      <View style={styles.headerContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
};

/**
 * WelcomeScreen Component
 */
const WelcomeScreen = ({ onContinue }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef(null);

  // Update current slide index on scroll
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  // Handle Next/Finish button press
  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      slidesRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      onContinue();
    }
  };

  // Pagination Dot Component
  const Pagination = () => {
    return (
      <View style={styles.paginationContainer}>
        {SLIDES.map((_, index) => {
          const inputRange = [
            (index - 1) * SCREEN_WIDTH,
            index * SCREEN_WIDTH,
            (index + 1) * SCREEN_WIDTH,
          ];

          const width = scrollX.interpolate({
            inputRange,
            outputRange: [8, 24, 8],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index.toString()}
              style={[
                styles.dot,
                { width, opacity }
              ]}
            />
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.neutral.background} />

      {/* Skip Button */}
      {currentIndex < SLIDES.length - 1 && (
        <TouchableOpacity style={styles.skipButton} onPress={onContinue}>
          <Text style={styles.skipText}>Atla</Text>
        </TouchableOpacity>
      )}

      {/* Slides */}
      <View style={{ flex: 1 }}>
        <FlatList
          data={SLIDES}
          renderItem={({ item }) => <SlideItem item={item} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          keyExtractor={(item) => item.id}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewConfig}
          scrollEventThrottle={32}
          ref={slidesRef}
        />
      </View>

      {/* Navigation Footer */}
      <View style={styles.navContainer}>
        <Pagination />

        <TouchableOpacity 
          style={styles.button}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {currentIndex === SLIDES.length - 1 ? 'Başla' : 'İlerle'}
          </Text>
          {currentIndex === SLIDES.length - 1 ? (
            <Check size={20} color={colors.neutral.white} weight="bold" />
          ) : (
            <ArrowRight size={20} color={colors.neutral.white} weight="bold" />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default memo(WelcomeScreen);
