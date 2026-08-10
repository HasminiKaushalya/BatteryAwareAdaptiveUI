import React from "react";
import { View, Text, Button } from "react-native";
import { useAdaptiveBattery } from "../hooks/useAdaptiveBattery";

export const BatteryTest = () => {
  const {
    batteryInfo,
    score,
    mode,
    settings,
    loading,
    error,
    refresh,
  } = useAdaptiveBattery();

  if (loading) {
    return (
      <View>
        <Text>Loading battery information...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>Battery: {batteryInfo?.batteryPercentage}%</Text>

      <Text>Charging: {batteryInfo?.chargingStatus}</Text>

      <Text>
        Power Save: {batteryInfo?.powerSaveMode ? "Enabled" : "Disabled"}
      </Text>

      <Text>Thermal Status: {batteryInfo?.thermalStatus}</Text>

      <Text>Temperature: {batteryInfo?.batteryTemperature}°C</Text>

      <Text>ABS: {score}</Text>

      <Text>Mode: {mode}</Text>

      <Text>Settings:</Text>

      <Text>{JSON.stringify(settings, null, 2)}</Text>

      <Button title="Refresh" onPress={refresh} />
    </View>
  );
};