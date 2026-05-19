/**
 * Features barrel export - Main entry point for all feature modules
 */

export { DashboardScreen } from './dashboard';
export { StatsScreen } from './stats';
export { SuggestionsScreen } from './suggestions';
export { SettingsScreen } from './settings';
export { ForecastScreen } from './forecast';
export { WelcomeScreen } from './welcome';
export { AiHubScreen } from './ai';
export { FinanceScreen } from './finance';

// Export hooks for external usage
export { useDashboard } from './dashboard';
export { useStats } from './stats';
export { useSuggestions } from './suggestions';
export { useSettings } from './settings';
export { useForecast } from './forecast';
