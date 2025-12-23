import api from "../services/apiService";

interface SellPriceUpdate {
  productId: number;
  sellPrice: number;
}

// Funksjon for å oppdatere salgsprisen på et produkt
export async function updateSellPrice(apiKey: string): Promise<void> {
  // Her skal produkt-ID og ny pris hentes fra UI
  const produktIdFraUI = 0;   
  const nyPrisFraUI = 0;    

  try {
    const response = await api.patch(
      "/Product/sellprice",
      {
        productId: produktIdFraUI,
        sellPrice: nyPrisFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Salgspris oppdatert:", response.data);
  } catch (error: any) {
    console.error("Feil ved oppdatering av salgspris:", error);
    throw error;
  }
}
