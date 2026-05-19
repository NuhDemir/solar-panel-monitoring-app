/**
 * useInterval - Hook for setting up auto-refresh intervals
 * Properly handles cleanup and pause/resume
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import { AppState } from 'react-native';

/**
 * Custom hook for interval-based operations
 * @param {Function} callback - Function to call on each interval
 * @param {number} delay - Interval in milliseconds (null to pause)
 * @param {boolean} immediate - Whether to call immediately on mount
 */
export const useInterval = (callback, delay, immediate = false) => {
  const savedCallback = useRef(callback);
  const intervalRef = useRef(null);

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Call immediately if requested
  useEffect(() => {
    if (immediate && delay !== null) {
      savedCallback.current();
    }
  }, [immediate, delay]);

  // Set up the interval
  useEffect(() => {
    if (delay === null || delay <= 0) {
      return;
    }

    intervalRef.current = setInterval(() => {
      savedCallback.current();
    }, delay);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [delay]);

  // Return function to manually clear interval
  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  return { clear };
};

/**
 * useAppState - Hook to track app foreground/background state
 * @returns {boolean} isActive - true if app is in foreground
 */
export const useAppState = () => {
  const [isActive, setIsActive] = useState(AppState.currentState === 'active');

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      setIsActive(nextAppState === 'active');
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  return isActive;
};

/**
 * usePolling - Hook for polling data with automatic start/stop
 * @param {Function} fetchFn - Async function to fetch data
 * @param {number} interval - Polling interval in ms
 * @param {boolean} enabled - Whether polling is enabled
 */
export const usePolling = (fetchFn, interval, enabled = true) => {
  const callback = useCallback(() => {
    if (enabled) {
      fetchFn();
    }
  }, [fetchFn, enabled]);

  useInterval(callback, enabled ? interval : null, true);
};

/**
 * useSmartPolling - AppState-aware polling that pauses when app is backgrounded
 * Senior-level optimization: Saves battery and reduces unnecessary network calls
 * 
 * @param {Function} fetchFn - Async function to fetch data
 * @param {number} interval - Polling interval in ms
 * @param {boolean} enabled - Whether polling is enabled
 * @param {Object} options - Additional options
 * @param {boolean} options.refetchOnForeground - Fetch immediately when app returns to foreground
 */
export const useSmartPolling = (fetchFn, interval, enabled = true, options = {}) => {
  const { refetchOnForeground = true } = options;
  const isActive = useAppState();
  const wasBackgrounded = useRef(false);
  
  // Track when app goes to background
  useEffect(() => {
    if (!isActive) {
      wasBackgrounded.current = true;
    }
  }, [isActive]);

  // Refetch when app comes back to foreground
  useEffect(() => {
    if (isActive && wasBackgrounded.current && refetchOnForeground && enabled) {
      wasBackgrounded.current = false;
      // Small delay to let the app fully resume
      const timer = setTimeout(() => {
        fetchFn();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isActive, fetchFn, refetchOnForeground, enabled]);

  // Only poll when app is active
  const shouldPoll = enabled && isActive;

  const callback = useCallback(() => {
    if (shouldPoll) {
      fetchFn();
    }
  }, [fetchFn, shouldPoll]);

  useInterval(callback, shouldPoll ? interval : null, true);
};
