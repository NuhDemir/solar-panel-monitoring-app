import React, { useState, useCallback, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppNavigator from './src/navigation/AppNavigator';
import { WelcomeScreen } from './src/features';
import { LoadingScreen, ErrorBoundary } from './src/components';

const WELCOME_SEEN_KEY = '@solar_monitor_welcome_seen';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(null); // null = loading, true = show, false = hide

  // Check if welcome was already seen
  useEffect(() => {
    const checkWelcomeSeen = async () => {
      try {
        // FOR TESTING ONLY: Clear settings to show welcome screen every time
        // await AsyncStorage.removeItem(WELCOME_SEEN_KEY); 
        
        // If you want to force show it now, run this once:
        await AsyncStorage.removeItem(WELCOME_SEEN_KEY);

        const seen = await AsyncStorage.getItem(WELCOME_SEEN_KEY);
        setShowWelcome(seen !== 'true');
      } catch {
        setShowWelcome(true);
      }
    };
    checkWelcomeSeen();
  }, []);

  // Handle continue from welcome screen
  const handleWelcomeContinue = useCallback(async () => {
    try {
      await AsyncStorage.setItem(WELCOME_SEEN_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setShowWelcome(false);
  }, []);

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <StatusBar style="dark" />
        {showWelcome === null ? (
          <LoadingScreen />
        ) : showWelcome ? (
          <WelcomeScreen onContinue={handleWelcomeContinue} />
        ) : (
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        )}
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
