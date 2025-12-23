/**
 * @author Marte-Marie Rønningen
 * LoginComponent
 * 
 * Komponent for å logge inn bruker til plattformen
 * 
 * @param {LoginProps} props
 */
import React, {useState} from "react";
import {Button, TextField, Container, Box, Divider} from "@mui/material";
import theme from "../Theme.tsx";
import { useAuth } from "../context/AuthContext.tsx";
import { useNavigate } from "react-router-dom";
import { Spa, SpaceBar } from "@mui/icons-material";

// Komponent for å logge inn bruker
const LoginComponent: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
// Funksjon for å logge inn bruker
    const handleLogin = async () => {
        try {
            await login(username, password);
            navigate('/dashboard');
        } catch (error: any) {
            console.error("Feil ved innlogging:", error);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box mt={4}>
                <TextField
                sx = {{
                    backgroundColor: theme.palette.background.default, 
                    textDecorationColor: 'red',
                    label: {
                        color: theme.palette.text.primary
                    }
                }}
                    label="Brukernavn"
                    variant="outlined"
                    fullWidth
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Brukernavn"
                />
                <Divider variant="middle" />
                <br></br>
                <TextField
                sx = {{
                    backgroundColor: theme.palette.background.default, 
                    color: theme.palette.text.primary,
                    label: {
                        color: theme.palette.text.primary,
                    }}}
                    label="Passord"
                    variant="outlined"
                    fullWidth
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Passord"
                />
                <Divider variant="middle" />              
                <br></br>
                <Button variant="contained" onClick={handleLogin} fullWidth sx ={{backgroundColor: theme.palette.text.disabled, color: theme.palette.text.primary}}>
                    Logg inn
                </Button>
            </Box>
        </Container>
    );
};

export default LoginComponent;