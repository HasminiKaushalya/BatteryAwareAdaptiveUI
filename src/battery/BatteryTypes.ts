// Represents the charging state of the device
export enum ChargingStatus {
  CHARGING = "charging",
  DISCHARGING = "discharging",
  FULL = "full",
  NOT_CHARGING = "not_charging",
  UNKNOWN = "unknown",
}

// Represents the thermal condition of the device
export enum ThermalStatus {
  NORMAL = "normal",
  WARM = "warm",
  HOT = "hot",
  CRITICAL = "critical",
  UNKNOWN = "unknown",
}

// Battery information collected from Android
export interface BatteryInfo {
  batteryPercentage: number;
  chargingStatus: ChargingStatus;
  powerSaveMode: boolean;
  thermalStatus: ThermalStatus;
  batteryTemperature: number;
  timestamp: number;
}