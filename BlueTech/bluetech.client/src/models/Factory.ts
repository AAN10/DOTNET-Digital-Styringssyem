export interface Factory {
    factoryId: number;
    name: string;
    isRunning: boolean;
    longitude: number;
    latitude: number;
    currentProductionCapacity: number;
    maxProductionCapacity: number;
    energySource: number;
  }