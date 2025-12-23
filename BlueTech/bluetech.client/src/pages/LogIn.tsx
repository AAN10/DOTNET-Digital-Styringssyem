/**
 * @author Marte-Marie Rønningen
 * LogIn
 * 
 * Komponent for å logge inn bruker
 *  
 */
import LoginComponent from "../components/LoginComponent";
import theme from "../Theme";
import {ThemeProvider, Box, Toolbar} from "@mui/material";
import {Stack} from "@mui/system";
import bluetechLogo from "../assets/logo6.png";


export default function LogIn() {
    return (
        <ThemeProvider theme={theme}>
            <Stack sx={{height: '100vh'}} justifyContent="center" alignItems="center">            
                <Toolbar sx ={{ display: "flex", justifyContent: "center" }}>
                <Box component="img" src={bluetechLogo} alt="BlueTech Logo" sx={{ width: 140, height: 140}} />
            </Toolbar>   
            <LoginComponent/>
            </Stack>
        </ThemeProvider>
    )
}