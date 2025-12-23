import api from "../services/apiService";

interface SellProductRequest {
  factoryProductionId: number;
  quantityToSell: number;
}

// Funksjon for å selge produkter fra fabrikkproduksjon
export async function sellProductFromFactory(apiKey: string): Promise<void> {
  // Her skal verdiene hentes fra UI
  const produksjonsIdFraUI = 0; 
  const antallFraUI = 0;        

  try {
    const response = await api.post(
      "/Product/sell",
      {
        factoryProductionId: produksjonsIdFraUI,
        quantityToSell: antallFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Produkt solgt:", response.data);
  } catch (error: any) {
    console.error("Feil ved salg av produkt:", error);
    throw error;
  }
}
