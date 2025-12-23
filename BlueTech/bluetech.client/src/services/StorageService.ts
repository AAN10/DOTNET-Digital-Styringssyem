import api from "../services/apiService";
import { Storage } from "../models/Storage";

export async function getStorage(): Promise<Storage[]> {
    try {
        const response = await api.get<Storage[]>("/Storage");
        return response.data;
    } catch (error: any) {
        console.error("Feil ved henting av produkter:", error);
        throw error;
    }
}