import { BatteryInfo } from "../battery/BatteryTypes";
import { SCORE_WEIGHTS } from "./ScoreWeights";

export class ScoreCalculator {

  static calculate(info: BatteryInfo): number {

    let score = 0;

    // Battery Percentage
    score += ((100 - info.batteryPercentage) / 100) * SCORE_WEIGHTS.batteryPercentage;

    // Charging Status
    if (info.chargingStatus === "charging") {
      score += 0;
    } else {
      score += SCORE_WEIGHTS.chargingStatus;
    }

    // Power Save Mode
    if (info.powerSaveMode) {
      score += SCORE_WEIGHTS.powerSaveMode;
    }

    return Math.round(score);
  }

}