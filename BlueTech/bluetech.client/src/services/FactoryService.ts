/**
 * Service for håndtering av fabrikk relaterte requests
 * @author Kjartan Øyen og Abdallah Amidu Ndikumana
 */

import api from "../services/apiService";

export const getFactories = async () => {
    try{
        const res = await api.get("/FactoryDb");
        return res.data;
    } catch (error: any) {
        console.error("Feil ved henting av fabrikker:", error);
        throw error;
    }
}

export const changeFactoryProductiongRate = async (id: number, productionRate: number) => {
    try {
        const response = await api.patch(`/FactoryDb/update-factory-production/${id}/${productionRate}`);
        return response.data;
    } catch (error: any) {
        console.error("Feil ved henting av produkter:", error);
        throw error;
    }
}

export const shutDownFactory = async (id: number) => {
    try {
        const response = await api.patch(`/FactoryDb/stop-factory/${id}`);
        return response.data;
    } catch (error: any) {
        console.error("Feil ved henting av produkter:", error);
        throw error;
    }
}

export const startUpFactory = async (id: number) => {
    try {
        const response = await api.patch(`/FactoryDb/start-factory/${id}`);
        return response.data;
    } catch (error: any) {
        console.error("Feil ved henting av produkter:", error);
        throw error;
    }
}