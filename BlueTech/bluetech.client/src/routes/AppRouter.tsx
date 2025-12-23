/**
 * @author Marte-Marie Rønningen og noe Kjartan Øyen
 * AppRouter
 * 
 * Router for hele applikasjonen
 */
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LogIn";
import Dashboard from "../pages/Dashboard";
import AdminPane from "../pages/AdminPane";
import Layout from "../layouts/Layout";
import PrivateRoute from "../routes/PrivateRoute";
import { useAuth } from "../context/AuthContext";
import PowerplantDetail from "../pages/powerplants/[id]";
import FactoryDetail from "../pages/factories/[id]";

const AppRouter = () => {
    const roleId = useAuth().roleId;
    console.log("testing", roleId);
    return (
        <Router>
            <Routes>
                {/* Login-siden vises uten layout */}
                <Route path="/login" element={<LoginPage />} />
        
                {/* Private ruter med felles layout */}
                <Route
                    element={
                        <PrivateRoute>
                            <Layout />
                        </PrivateRoute>
                    }
                >

                    <Route index element={<Dashboard />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="adminpane" element={<AdminPane />} />

                    {/* Dynamiske kraftverk sider*/}
                    <Route path="powerplants/:id" element={<PowerplantDetail />} />
                    <Route path="factories/:id" element={<FactoryDetail />} />
                    
                
                </Route>

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </Router>
    );
};
  

export default AppRouter;
