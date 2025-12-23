import api from "../services/apiService";

interface StorageSellRequest {
  storageId: number;
  quantityToSell: number;
}

// Funksjon for å selge produkt fra lager
export async function sellFromStorage(apiKey: string): Promise<void> {
  // Her skal verdiene hentes fra UI
  const storageIdFraUI = 0;  
  const antallFraUI = 0;     

  try {
    const response = await api.patch(
      "/Storage/sell",
      {
        storageId: storageIdFraUI,
        quantityToSell: antallFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Produkt solgt fra lager:", response.data);
  } catch (error: any) {
    console.error("Feil ved salg fra lager:", error);
    throw error;
  }
}
