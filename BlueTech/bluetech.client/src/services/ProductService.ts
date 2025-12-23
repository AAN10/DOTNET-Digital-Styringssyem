import api from "../services/apiService";
import { Product } from "../models/Product";

export async function getProducts(): Promise<Product[]> {
    try {
        const response = await api.get<Product[]>("/Product");
        return response.data;
    } catch (error: any) {
        console.error("Feil ved henting av produkter:", error);
        throw error;
    }
}
