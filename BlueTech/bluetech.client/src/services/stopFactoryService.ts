import api from "../services/apiService";

interface StopFactoryRequest {
  factoryId: number;
}

// Funksjon for å stoppe en fabrikk
export async function stopFactoryService(apiKey: string): Promise<void> {
  // her skal fabrikk-ID hentes fra UI
  const factoryIdFraUI = 0; 

  try {
    const response = await api.patch(
      "/Factory/stop",
      { factoryId: factoryIdFraUI },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Fabrikken er stoppet:", response.data);
  } catch (error: any) {
    console.error("Feil ved stopp av fabrikk:", error);
    throw error;
  }
}
