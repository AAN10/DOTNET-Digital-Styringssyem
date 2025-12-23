/**
 * @author Marte-Marie Rønningen
 * Layout
 * 
 * Layout for hele applikasjonen som inneholder navbar og sidebaren, og sørger for riktig plassering av ulike komponenter
 *  
 * @param {LayoutProps} props
 */
import React from 'react';
import NavBar from '../components/NavBar';
import LeftSidebar from '../components/SideBar';
import { Outlet } from 'react-router-dom';
import {Box, useMediaQuery} from "@mui/material";
import CssBaseline from '@mui/material/CssBaseline';
import theme from '../Theme';

const drawerWidth = 200;

interface LayoutProps {
    children?: React.ReactNode;  // Definerer at `children` kan være hvilket som helst React-element
}
const Layout: React.FC<LayoutProps> = ({ children }) => {
  const isIpad = useMediaQuery('(max-width: 1024px)');
  const drawerWidth = isIpad ? 150 : 200;
    //console.log('children', children);
    return (
        <>
        <Box 
        sx={{ 
          backgroundColor: theme.palette.secondary.main,
          paddingTop: 1,
          paddingBottom: 2, 
          paddingLeft: 2,
          paddingRight: 2,
          minHeight: '100vh',
          borderRadius: 2,
          marginLeft: drawerWidth + 'px',
          }}>
          <CssBaseline/>
            <LeftSidebar drawerWidth={drawerWidth} />
            <Box 
            component="main" 
            sx={{ 
                flexGrow: 1, 
                p: { xs: 1.5, sm: 2.5, md: 3},
                borderRadius: 2,
                width: '100%',
                minWidth: 0,
                }}>
              {children || <Outlet />}
            </Box>
          </Box>
        </>
      );
    };
    

export default Layout;