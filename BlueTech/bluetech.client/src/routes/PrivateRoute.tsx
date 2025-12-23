/**
 * @author Marte-Marie Rønningen og noe Kjartan Øyen
 * PrivateRoute
 * 
 * Komponent for å beskytte ruter med autentisering
 * 
 * @param {PrivateRouteProps} props
 */
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx"; // oppdater stien etter behov

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  console.log("isAuthenticated", isAuthenticated);
  // Hvis brukeren ikke er autentisert, send dem til login-siden
  if (!isAuthenticated) {
    console.log("isAuthenticated", "test");
    return <Navigate to="/login" replace />;
  }

  // Hvis brukeren er autentisert, render komponenten som er beskyttet
  return <>{children}</>;
};

export default PrivateRoute;
