/**
 * Context for autentisering, setter opp alt som er nødvendig for å behandle en innlogget bruker og kunne sette opp 
 * en autprovider, som er ett av de ytre lagene vi har i klient siden
 * @author Kjartan Øyen 
 */
import {createContext, useState, useContext, useEffect} from "react";
import { login as apiLogin } from "../services/userApi";


// grensesnitt for autentisering - definerer hvilke verdier Context gir
interface AuthContextType {
    roleId: number | null; 
    username: string | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void; // funksjon for å logge ut
    isAuthenticated: boolean;
}

// oppretter Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider 
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [roleId, setRoleId] = useState<number | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState<string | null>(null);

    const isTokenValid = (token: string) => {
        try {
            const payload = JSON.parse(atob(token.split(".")[1])); // Dekoder JWT
            return payload.exp * 1000 > Date.now(); // Sjekker om token er utløpt
        } catch {
            return false; // Hvis dekoding feiler, er token ugyldig
        }
    };

    useEffect(() => {
        // sjekker om bruker er logget inn
        const token = localStorage.getItem("token");
        const storedRole = localStorage.getItem("roleId");
        const roleIdsjekk = storedRole ? parseInt(storedRole, 10) : null;
        
        console.log("storedRole - useEffect:", storedRole);
        console.log("roleIdsjekk - useEffect:", roleIdsjekk);
        
        if (token && roleIdsjekk !== null && token !== "undefined" && isTokenValid(token)) {
            setIsAuthenticated(true);
            setRoleId(roleIdsjekk);
        } 
    }, []);


    const login = async (username: string, password: string) => {
        try {
            const res = await apiLogin(username, password);
            console.log('login-user-api', res);
            if(res?.roleId !== undefined) {
                setRoleId(res.roleId); // setter brukernavn i state'
                setUsername(res.username);
                localStorage.setItem("roleId", res.roleId.toString());
                localStorage.setItem("username", res.username);
            } else {
                console.error("Ingen rolle returnert fra API.")
            }        
            setIsAuthenticated(true);
            localStorage.setItem("token", res.token); // lagrer token i localStorag
        } catch (error) {
            console.error("Feil ved innlogging:", error);
        }
    };

    const logout = () => {
        setRoleId(null);
        setUsername(null);
        setIsAuthenticated(false);
        localStorage.removeItem("token");
        localStorage.removeItem("roleId");
    };

    // oppdaterer isAuthenticated verdien basert på om token er satt eller ikke
    return (
        <AuthContext.Provider value={{ isAuthenticated, roleId, username, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    console.log('useAuth', context);
    if (!context) {
        throw new Error("useAuth må brukes innenfor en AuthProvider");
    }
    return context;
}

export default AuthProvider;