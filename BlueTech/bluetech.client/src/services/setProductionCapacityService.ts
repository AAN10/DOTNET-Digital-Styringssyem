import api from "../services/apiService";

interface ProductionCapacityRequest {
  factoryId: number;
  productionCapacity: number;
}

// Funksjon for å sette produksjonskapasiteten for en fabrikk
export async function setProductionCapacityService(apiKey: string): Promise<void> {
  // her skal fabrikk-ID og produksjonskapasitet hentes fra UI
  const factoryIdFraUI = 0;             
  const productionCapacityFraUI = 0;    

  try {
    const response = await api.patch(
      "/Factory/productioncapacity",
      {
        factoryId: factoryIdFraUI,
        productionCapacity: productionCapacityFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Produksjonskapasitet satt:", response.data);
  } catch (error: any) {
    console.error("Feil ved setting av kapasitet:", error);
    throw error;
  }
}
