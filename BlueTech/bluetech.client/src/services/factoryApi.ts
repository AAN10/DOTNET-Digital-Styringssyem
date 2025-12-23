/**
 * metoder forå hente alle fabrikker fra databasen til navigering og oppsett av dynamisk side
 * (dette skal inn i service senere)
 * 
 * @author Kjartan Øyen
 */
import api from "./apiService";

// henter liste over alle fabrikker som skal ha en navigasjons knapp
export const getFactoryNavigationList = async () => {
    const res = await api.get("/FactoryDb/side-info");
    return res.data;
}

// henter info om fabrikk ved hjelp av id
export const getFactoryById = async (id: number) => {
    const res = await api.get(`/FactoryDb/${id}`);
    return res.data;
}