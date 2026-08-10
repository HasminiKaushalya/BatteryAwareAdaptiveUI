import { BatteryService } from "./BatteryService";
import { ScoreCalculator } from "../scoreEngine/ScoreCalculator";
import { ScoreEngine } from "../scoreEngine/ScoreEngine";
import { OptimizationManager } from "../optimizations/OptimizationManager";

export class BatteryManager {

  static async getAdaptiveSettings() {

    const batteryInfo = await BatteryService.getBatteryInfo();

    const score = ScoreCalculator.calculate(batteryInfo);

    const mode = ScoreEngine.determineMode(batteryInfo);

    const settings = OptimizationManager.getSettings(mode);

    return {

      batteryInfo,

      score,

      mode,

      settings,

    };

  }

}