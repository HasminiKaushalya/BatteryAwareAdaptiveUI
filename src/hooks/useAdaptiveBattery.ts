import { useEffect, useState } from "react";
import { BatteryManager } from "../battery/BatteryManager";

export const useAdaptiveBattery = () => {
  const [adaptiveData, setAdaptiveData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const updateBatteryData = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await BatteryManager.getAdaptiveSettings();

      setAdaptiveData(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    updateBatteryData();
  }, []);

  return {
    batteryInfo: adaptiveData?.batteryInfo ?? null,
    score: adaptiveData?.score ?? null,
    mode: adaptiveData?.mode ?? null,
    settings: adaptiveData?.settings ?? null,
    loading,
    error,
    refresh: updateBatteryData,
  };
};