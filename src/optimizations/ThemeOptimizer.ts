import { AdaptiveMode } from "../scoreEngine/ScoreEngine";

export interface ThemeSettings {
  theme: string;
}

export class ThemeOptimizer {

  static getSettings(mode: AdaptiveMode): ThemeSettings {

    switch (mode) {

      case AdaptiveMode.PERFORMANCE:
        return { theme: "default" };

      case AdaptiveMode.BALANCED:
        return { theme: "balanced" };

      case AdaptiveMode.POWER_SAVER:
        return { theme: "batterySaver" };

      case AdaptiveMode.ULTRA_SAVER:
        return { theme: "ultraSaver" };

      default:
        return { theme: "default" };
    }
  }
}