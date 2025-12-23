/**
 * metoder relatert til produkt produksjoner
 * 
 * @author Kjartan Øyen
 */
import api from "../services/apiService";


// henter produksjoner mellom tidspunkter
export const getProductionsBetweenDates = async (startDate: string, endDate: string) => {
    const res = await api.get(`/ProductionDb/${startDate}/${endDate}`);
    return res.data;
}