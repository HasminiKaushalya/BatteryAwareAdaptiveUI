import { AdaptiveMode } from "../scoreEngine/ScoreEngine";

export interface AdaptiveUIConfig {
  enableAnimations: boolean;
  enableImageOptimization: boolean;
  enableVideoOptimization: boolean;
  enableApiPollingOptimization: boolean;
  enableBackgroundTaskOptimization: boolean;
  enableRenderingOptimization: boolean;
  enableThemeOptimization: boolean;
  enableColorPaletteOptimization: boolean;

  pollingInterval?: number;

  enabledModes?: AdaptiveMode[];
}

export const defaultAdaptiveUIConfig: AdaptiveUIConfig = {
  enableAnimations: true,
  enableImageOptimization: true,
  enableVideoOptimization: true,
  enableApiPollingOptimization: true,
  enableBackgroundTaskOptimization: true,
  enableRenderingOptimization: true,
  enableThemeOptimization: true,
  enableColorPaletteOptimization: true,

  pollingInterval: 10000,

  enabledModes: [
    AdaptiveMode.PERFORMANCE,
    AdaptiveMode.BALANCED,
    AdaptiveMode.POWER_SAVER,
    AdaptiveMode.ULTRA_SAVER,
  ],
};