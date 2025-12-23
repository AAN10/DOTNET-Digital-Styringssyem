/**
 * @author Marte-Marie Rønningen
 * NavBar
 * 
 * Komponent for å vise navbar, men som har blitt valgt bort grunnet at vi ønsket kun ha sidebar. 
 * 
 */

import {AppBar, Box, IconButton, Toolbar, Typography} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import theme from "../Theme.tsx";
import { useAuth } from "../context/AuthContext.tsx";

export default function NavBar(){
   const { logout } = useAuth();

    return (
      <AppBar       
        position="fixed"
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          boxShadow: 'none',
        }}
      >
      <Toolbar>
        <Typography 
          variant="h6" 
          noWrap 
          component="div"
          sx={{ mr: 10, color: theme.palette.text.primary}}
        >
          BlueTech
        </Typography>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2 }}
          onClick={logout}
        >
          <SettingsIcon />
        </IconButton>
        <IconButton 
          size="large" 
          edge="start" 
          color="inherit" 
          aria-label="menu" 
          sx={{ ml: 'auto', mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
    )
}