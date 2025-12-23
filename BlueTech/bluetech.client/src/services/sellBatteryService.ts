import api from "../services/apiService";

interface SellRequest {
  quantityToSell: number;
}

// Funksjon for å selge et produkt basert på antall brukeren skriver inn i UI
export async function sellBatteryService(apiKey: string): Promise<void> {
    // implementer loggik for å herne antall batterier som skal selges fra UI HER
    const antallFraUI = 0;

    try {
      const response = await api.patch(
        "/Storage/sell",
        { quantityToSell: antallFraUI },
        {
          headers: {
            ApiKey: apiKey,
          },
        }
      );
      console.log("Respons fra salg:", response.data);
    } catch (error: any) {
      console.error("Feil under salg:", error);
      throw error;
    }
  }
  
