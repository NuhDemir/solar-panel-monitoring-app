/**
 * useApi - Generic hook for API calls with loading/error state
 * Provides consistent API handling across the app
 */

import { useState, useCallback } from 'react';

/**
 * Generic API hook for any async operation
 * @returns {Object} API state and execute function
 */
export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  /**
   * Execute an async API call
   * @param {Function} apiFunc - Async function that returns {data, error}
   * @returns {Promise<{data: any, error: string|null}>}
   */
  const execute = useCallback(async (apiFunc) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiFunc();
      
      if (result.error) {
        setError(result.error);
        setData(null);
        return result;
      }
      
      setData(result.data);
      setError(null);
      return result;
    } catch (err) {
      const errorMessage = err.message || 'Beklenmeyen bir hata oluştu';
      setError(errorMessage);
      setData(null);
      return { data: null, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Reset all state
   */
  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setData(null);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
    setData,
    setError,
  };
};

/**
 * useApiWithRefresh - API hook with auto-refresh capability
 * @param {Function} apiFunc - Async function to call
 * @param {number} interval - Refresh interval in ms (0 = disabled)
 * @param {Array} deps - Dependencies to trigger refetch
 */
export const useApiWithRefresh = (apiFunc, interval = 0, deps = []) => {
  const { data, loading, error, execute } = useApi();
  const [refreshing, setRefreshing] = useState(false);

  // Initial fetch
  const fetch = useCallback(async () => {
    await execute(apiFunc);
  }, [execute, apiFunc, ...deps]);

  // Manual refresh
  const refresh = useCallback(async () => {
    setRefreshing(true);
    await execute(apiFunc);
    setRefreshing(false);
  }, [execute, apiFunc]);

  return {
    data,
    loading: loading && !refreshing,
    refreshing,
    error,
    fetch,
    refresh,
  };
};
