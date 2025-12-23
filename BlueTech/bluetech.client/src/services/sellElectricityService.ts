import api from "../services/apiService";

interface ElectricitySellRequest {
  powerProductionId: number;
  quantityToSell: number;
}

// Sender forespørsel til API for å selge strøm fra en produksjon
export async function sellElectricityService(apiKey: string): Promise<void> {
  // Her skal verdiene hentes fra UI
  const powerProductionIdFraUI = 0;  
  const quantityToSellFraUI = 0;     

  try {
    const response = await api.patch(
      "/Electricity/sell",
      {
        powerProductionId: powerProductionIdFraUI,
        quantityToSell: quantityToSellFraUI,
      },
      {
        headers: {
          ApiKey: apiKey,
        },
      }
    );
    console.log("Strømsalg fullført:", response.data);
  } catch (error: any) {
    console.error("Feil ved strømsalg:", error);
    throw error;
  }
}
