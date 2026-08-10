import {
  AdaptiveUIConfig,
  defaultAdaptiveUIConfig,
} from "./AdaptiveUIConfig";

export class ConfigurationManager {
  private static config: AdaptiveUIConfig = {
    ...defaultAdaptiveUIConfig,
  };

  static configure(customConfig: Partial<AdaptiveUIConfig>): void {
    ConfigurationManager.config = {
      ...defaultAdaptiveUIConfig,
      ...customConfig,
    };
  }

  static getConfig(): AdaptiveUIConfig {
    return ConfigurationManager.config;
  }

  static reset(): void {
    ConfigurationManager.config = {
      ...defaultAdaptiveUIConfig,
    };
  }
}