import api from "../services/apiService";

interface AddToStorageRequest {
  factoryProductionId: number;
  storageId: number;
  quantity: number;
}

// Funksjon for å legge til produkter i lager fra fabrikkproduksjon
export async function addToStorage(apiKey: string): Promise<void> {
  // her skal verdiene hentes fra UI
  const produksjonIdFraUI = 0; 
  const storageIdFraUI = 0;    
  const antallFraUI = 0;       

  try {
    const response = await api.post(
      "/Storage/add",
      {
        factoryProductionId: produksjonIdFraUI,
        storageId: storageIdFraUI,
        quantity: antallFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Produkter lagt til i lager:", response.data);
  } catch (error: any) {
    console.error("Feil ved lagertillegg:", error);
    throw error;
  }
}
