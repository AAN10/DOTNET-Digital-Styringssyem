import api from "./apiService";

export interface ProductionDataPoint {
  productionDate: string;
  quantity: number;
}

export const getProductionsToday = async (factoryId: number): Promise<ProductionDataPoint[]> => {
  const response = await api.get(`/TestApi/productions-today/${factoryId}`);
  return response.data;
};

export const getLatestProduction = async (factoryId: number): Promise<ProductionDataPoint> => {
  const response = await api.get(`/TestApi/productions-Latest-by-factory-id/${factoryId}`);
  return response.data;
};
