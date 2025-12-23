/**
 * metoder relatert til strømproduksjoner
 * 
 * @author Kjartan Øyen
 */
import api from "./apiService";

// henter data fra api om energi produksjoner basert på tid
export const getEnergyProductionByTimeAsync = async (from: string, to: string) => {
    const res = await api.get(`/EnergyProductionDb/${from}/${to}`);
    
    return res.data;
}