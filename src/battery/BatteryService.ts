import {
  BatteryInfo,
  ChargingStatus,
  ThermalStatus,
} from "./BatteryTypes";

export class BatteryService {

  static async getBatteryInfo(): Promise<BatteryInfo> {

    // Temporary values for development
    return {
      batteryPercentage: 100,

      chargingStatus: ChargingStatus.CHARGING,

      powerSaveMode: false,

      thermalStatus: ThermalStatus.NORMAL,

      batteryTemperature: 30,

      timestamp: Date.now(),
    };

  }

}