import { ScoreCalculator } from "./ScoreCalculator";
import { BatteryInfo } from "../battery/BatteryTypes";

export enum AdaptiveMode {
  PERFORMANCE = "Performance",
  BALANCED = "Balanced",
  POWER_SAVER = "Power Saver",
  ULTRA_SAVER = "Ultra Saver",
}

export class ScoreEngine {

  static determineMode(batteryInfo: BatteryInfo): AdaptiveMode {

    const abs = ScoreCalculator.calculate(batteryInfo);

    if (abs <= 25) {
      return AdaptiveMode.PERFORMANCE;
    }

    if (abs <= 50) {
      return AdaptiveMode.BALANCED;
    }

    if (abs <= 75) {
      return AdaptiveMode.POWER_SAVER;
    }

    return AdaptiveMode.ULTRA_SAVER;
  }
}