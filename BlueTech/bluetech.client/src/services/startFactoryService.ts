import api from "../services/apiService";

interface StartFactoryRequest {
  factoryId: number;
}

// Funksjon for å starte en fabrikk via API
export async function startFactoryService(apiKey: string): Promise<void> {
  // Her skal fabrikk-ID hentes fra UI
  const factoryIdFraUI = 0;

  try {
    const response = await api.patch(
      "/Factory/start",
      { factoryId: factoryIdFraUI },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Fabrikk startet:", response.data);
  } catch (error: any) {
    console.error("Feil ved oppstart av fabrikk:", error);
    throw error;
  }
}
