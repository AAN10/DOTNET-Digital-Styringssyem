import api from "./apiService";
import { Storage } from "../models/Storage";

export async function getStorageByFactory(factoryId: number): Promise<Storage | null> {
  try {
    const response = await api.get<Storage[]>(`/StorageDb`);
    const match = response.data.find(s => s.factoryId === factoryId);
    return match ?? null;
  } catch (error) {
    console.error("Feil ved henting av lagerdata:", error);
    return null;
  }
}
