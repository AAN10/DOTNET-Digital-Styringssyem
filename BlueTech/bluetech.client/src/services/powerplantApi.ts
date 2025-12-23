import api from "./apiService";

// metode for å hente alle kraftverk fra databasen
export const getPowerPlantsNavigationList = async () => {
    const res = await api.get("/PowerplantDb/side-info");
    return res.data;
}

// metode forå hente et kraftverk fra databasen, basert på id
export const getPowerPlantById = async (id: number) => {
    const res = await api.get(`/powerplantDb/${id}`);
    return res.data;
}

export const getProductionRate = async (id: number) => {
    const res = await api.get('/PowerplantDb/${id}/productionRate');
    return res.data;
};

export const updateProductionRate = async (id: number, productionRate: number) => {
    return api.put('/PowerplantDb/${id}/productionRate', { productionRate });
}