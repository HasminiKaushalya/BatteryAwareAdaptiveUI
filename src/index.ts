// Main public API
export { useAdaptiveBattery } from "./hooks/useAdaptiveBattery";

// Battery types
export {
  ChargingStatus,
  ThermalStatus,
} from "./battery/BatteryTypes";

export type {
  BatteryInfo,
} from "./battery/BatteryTypes";

// Adaptive modes
export {
  AdaptiveMode,
} from "./scoreEngine/ScoreEngine";