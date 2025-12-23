import api from "../services/apiService";

interface EnergySourceRequest {
  factoryId: number;
  energySource: number;
}

// Setter hvilken energikilde en fabrikk skal bruke
export async function setFactoryEnergySourceService(apiKey: string): Promise<void> {
  // Her skal fabrikk-ID og energikilde hentes fra UI
  const factoryIdFraUI = 0;     
  const energySourceFraUI = 0; 

  try {
    const response = await api.patch(
      "/Factory/energySource",
      {
        factoryId: factoryIdFraUI,
        energySource: energySourceFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Energikilde satt:", response.data);
  } catch (error: any) {
    console.error("Feil ved setting av energikilde:", error);
    throw error;
  }
}
