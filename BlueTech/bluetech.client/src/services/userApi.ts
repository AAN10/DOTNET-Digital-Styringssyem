/**
 * Metoder for kommunikasjon med backend for håndtering av bruker opperasjoner
 * @author Kjartan Øyen
 */
import api from "./apiService";

export const login = async (username: string, password: string) => {
    try {
        const response = await api.post("/auth/login", { username, password });
        console.log('login-user-api', response)
        return response.data; // returnerer token og brukerdata
    } catch (error: any) {
        console.error("Feil ved innlogging:", error);
        throw error;
    }
};

const getUser = async() => {
    try {
        const response = await api.get("/user", {
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
            },
        });
        return response.data;
    } catch (error: any) {
        console.error("Feil ved henting av brukerdata:", error);
        throw error;
    }
}

// metode for å legge til bruker i systemet
export const createUser = async (userData: {firstName: string, lastName: string, username: string, password: string, roleId: number}) => {
    const res = await api.post('/user', userData);
    return res.data;
}

// metode for å hente en bruker fra systemet/databasen
export const getUserById = async (userId: number) => {
    const res = await api.get(`/user/${userId}`);
    return res.data;
}

// metode for å oppdatere en bruker i systemet/databasen
export const updateUser = async (userId: number, userData: {firstName: string, lastName: string, username: string, password: string, roleId: number}) => {
    const res = await api.put(`/user/${userId}`, userData);
    return res.data;
}
