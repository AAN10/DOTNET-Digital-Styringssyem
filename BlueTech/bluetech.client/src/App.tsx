/**
 * @author Marte-Marie Rønningen
 * App
 * 
 * Hovedkomponent for hele applikasjonen
 */
import { ThemeProvider } from '@emotion/react';
import './App.css';
import theme from "./Theme.tsx";
import {RouterProvider} from "react-router-dom";
import AppRouter from './routes/AppRouter.tsx';


function App() {
    return (
        <ThemeProvider theme={theme}>
            <AppRouter/>
        </ThemeProvider>
    )
}
export default App;
