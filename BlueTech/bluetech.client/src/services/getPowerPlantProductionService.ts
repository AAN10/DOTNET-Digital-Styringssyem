import api from "../services/apiService";

// Henter produksjonsdata for kraftverk i gitt periode
export async function getPowerPlantProductionService(
  powerPlantId: number,
  startDate: string, // Format: "MM-DD-YYYY HH:MM:SS"
  endDate: string,
  apiKey: string
): Promise<any> {
  try {
    const response = await api.get(`/PowerPlant/${powerPlantId}/production`, {
      params: {
        startDate,
        endDate,
      },
      headers: {
        ApiKey: apiKey,
      },
    });

    console.log("Produksjonsdata hentet:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Feil ved henting av produksjonsdata:", error);
    throw error;
  }
}
