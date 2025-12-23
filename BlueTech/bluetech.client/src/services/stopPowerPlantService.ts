import api from "../services/apiService";

// Funksjon for å stoppe et kraftverk
export async function stopPowerPlantService(apiKey: string): Promise<void> {
  // her skal kraftverks-ID hentes fra UI (inputfelt eller dropdown)
  const powerPlantIdFraUI = 0;

  try {
    const response = await api.patch(
      `/PowerPlant/stop?PowerPlantId=${powerPlantIdFraUI}`, 
      null,
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Kraftverk stoppet:", response.data);
  } catch (error: any) {
    console.error("Feil ved stopp av kraftverk:", error);
    throw error;
  }
}
