import api from "../services/apiService";

// Funksjon for å starte et kraftverk
export async function startPowerPlantService(apiKey: string): Promise<void> {
  // her skal kraftverks-ID hentes fra UI (inputfelt eller dropdown)
  const powerPlantIdFraUI = 0; // <-- Bytt ut med faktisk ID fra brukerinput

  try {
    const response = await api.patch(
      `/PowerPlant/start?PowerPlantId=${powerPlantIdFraUI}`, // Bruk query parameter
      null,
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Kraftverk startet:", response.data);
  } catch (error: any) {
    console.error("Feil ved start av kraftverk:", error);
    throw error;
  }
}
