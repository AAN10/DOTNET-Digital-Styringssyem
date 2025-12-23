/**
 * @author Marte-Marie Rønningen og noe Kjartan Øyen
 * SideBar
 * 
 * Komponent for å vise sidebar, ved bruk av dynamiske sider og med rollebasert tilgang
 * 
 * @param {LeftSidebarProps} props
 */ 
import React, { Fragment, useEffect, useState } from 'react';
import {
    Toolbar,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider, 
    Drawer,
    Box
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import PowerIcon from '@mui/icons-material/Power';
import DashboardIcon from '@mui/icons-material/Dashboard';
import theme from "../Theme.tsx";
import { useAuth } from '../context/AuthContext.tsx';
import bluetechLogo from '../assets/logo6.png';
import { getPowerPlantsNavigationList } from '../services/powerplantApi';
import { getFactoryNavigationList } from '../services/factoryApi';
import FactoryIcon from '@mui/icons-material/Factory';
import { AdminPanelSettings } from '@mui/icons-material';
import { Logout } from '@mui/icons-material';
import logout from '../context/AuthContext.tsx';


interface LeftSidebarProps {
    drawerWidth?: number
}

export default function LeftSidebar({ drawerWidth }: LeftSidebarProps) {
    const location = useLocation();
    const user = useAuth().username;
    const roleId = useAuth().roleId;
    console.log('frontend', user);
    const [powerplants, setPowerplants] = useState<any[]>([]);
    const [factories, setFactories] = useState<any[]>([]);

//  Henter liste over alle fabrikker og powerplants som skal ha en navigasjons knapp
    useEffect(() => {
        const fetchPowerplants = async () => {
          try {
            const response = await getPowerPlantsNavigationList();
            setPowerplants(response);
            const factoryRes = await getFactoryNavigationList();
            setFactories(factoryRes);
          } catch (error) {
            console.error('Error fetching powerplants:', error);
          }
        };
        fetchPowerplants();
      }, []);
// Henter liste over alle fabrikker og powerplants som skal ha en navigasjons knapp og lager komponenten
    return (
        <Drawer
          variant="permanent"
          anchor="left"
          sx={{
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.text.primary,
              borderRight: 0,
              boxSizing: "border-box",
              width: drawerWidth,
              overflowX: "visible",
            },
          }}
        >
          <Toolbar sx ={{ display: "flex", justifyContent: "center" }}>
            <Box component="img" src={bluetechLogo} alt="BlueTech Logo" sx={{ width: 110, height: 110}} />
          </Toolbar>            
  
      
          <List sx={{ mt: 1}}> 
            <ListItem disablePadding sx = {{ justifyContent: 'left' }} >
              <ListItemText sx={{ color: theme.palette.text.secondary }}/>
              <ListItemButton
              className='customShape'
                component={RouterLink}
                to="/dashboard"
                selected={location.pathname === '/' || location.pathname === '/dashboard'}
                sx={{
                  mx: 2,
                  color: theme.palette.text.secondary,
                  '&.Mui-selected': {
                    backgroundColor: theme.palette.secondary.main,
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)', 
                    color: theme.palette.text.primary,
                    position: 'relative',
                    width: 'calc(100% + 40px)',
                    marginRight: '-40px',
                    borderRadius: '40px',
                    zIndex: 1,
                          '& .MuiListItemIcon-root, & .MuiListItemIcon-root .MuiSvgIcon-root': {
                            color: theme.palette.text.primary,
                          },
                },
                }}
              >
                 <ListItemIcon sx = {{
                        minWidth: 30, 
                        mr: 1
                      }}>
                    <DashboardIcon sx ={{
                      color: theme.palette.text.secondary,
                      fontSize: 20
                      }}/>
                </ListItemIcon>
                <ListItemText primary="Dashboard" sx = {{marginRight: 20}}/>
              </ListItemButton>
            </ListItem>
          </List>
    
          <Divider sx={{ mt: 2, backgroundColor: "white" }} />

          {/* ---  Factories  ---*/}
          <List>
            {factories.map((factory) => {
              const path = `/factories/${factory.id}`;
    
              return (
                <Fragment key={factory.id}>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={RouterLink}
                      to={path}
                      selected={location.pathname === path}
                      sx={{
                        borderRadius: 40,
                        mx: 2,
                        color: theme.palette.text.secondary,
                        '&.Mui-selected': {
                          backgroundColor: theme.palette.secondary.main,
                          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)', 
                          color: theme.palette.text.primary,
                          position: 'relative',
                          width: 'calc(100% + 40px)',
                          marginRight: '-40px',
                          borderRadius: '40px',
                          zIndex: 1,
                          '& .MuiListItemIcon-root, & .MuiListItemIcon-root .MuiSvgIcon-root': {
                            color: theme.palette.text.primary,
                          },
                        },
                      }}
                    > 
                      <ListItemIcon sx = {{
                        minWidth: 30, 
                        mr: 1
                      }}>
                        <FactoryIcon sx={{
                          color: theme.palette.text.secondary,
                          fontSize: 20
                          }} />
                      </ListItemIcon>
                      <ListItemText primary={factory.name.replace("BlueTech ", "").replace("Factory", "")}/>
                    </ListItemButton>
                  </ListItem>
                </Fragment>
              );
            })}
          </List>
    
          {/* ---  PowerPlants  ---*/}
          <Divider sx={{ mt: 2, backgroundColor: "white" }} />
    
          <List>
            {powerplants.map((plant) => {
              const path = `/powerplants/${plant.id}`;
            
            return (
              <Fragment key={plant.id}>
                <ListItem disablePadding>
                  <ListItemButton
                    component={RouterLink}
                    to={path}
                    selected={location.pathname === path}
                    sx={{
                      borderRadius: 12,
                      mx: 2,
                      color: theme.palette.text.secondary,
                      '&.Mui-selected': {
                        backgroundColor: theme.palette.secondary.main,
                        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)', 
                        color: theme.palette.text.primary,
                        position: 'relative',
                        width: 'calc(100% + 40px)',
                        marginRight: '-40px',
                        borderRadius: '40px',
                        zIndex: 1,
                        '& .MuiListItemIcon-root, & .MuiListItemIcon-root .MuiSvgIcon-root': {
                          color: theme.palette.text.primary,
                        },
                      },
                    }}  
                  >
                    <ListItemIcon sx = {{
                      minWidth: 30, 
                      mr: 1
                      }}>
                      <PowerIcon sx={{ 
                        color: theme.palette.text.secondary,
                        fontSize: 20
                        }} />
                    </ListItemIcon>
                    <ListItemText primary={plant.name.replace("BlueTech ", "").replace("Factory", "")} />
                  </ListItemButton>
                </ListItem>
              </Fragment>
              
            )})}
          </List>

            {/* Hvis bruker har rolleID: 2 */
            /* legg til når vi har en side for noe bare superviser og oppover skal se 
            roleId !== null && roleId >= 2 && (
              <>
                <Divider sx={{ mt: 2, backgroundColor: "white" }} />

                <List>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={RouterLink}
                      to="/dashboard"
                      selected={location.pathname === '/' || location.pathname === '/dashboard'}
                      sx={{
                        borderRadius: 12,
                        mx: 2,
                        '&.Mui-selected': {
                          backgroundColor: theme.palette.secondary.main,
                          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)', 
                          color: theme.palette.text.secondary,
                          position: 'relative',
                          width: 'calc(100% + 40px)',
                          marginRight: '-40px',
                          borderRadius: '40px',
                          zIndex: 1
                        },
                      }}
                    >
                      <ListItemIcon>
                        <DashboardIcon sx={{ color: theme.palette.text.secondary }} />
                      </ListItemIcon>
                      <ListItemText primary="Dashboard" />
                    </ListItemButton>
                  </ListItem>
                </List>
              </>
              
            )
            */
            }


            {/* Hvis bruker har rolleID: 3 */
            roleId !== null && roleId >= 3 && (
              <>
                <Divider sx={{ mt: 2, backgroundColor: "white" }} />

                <List>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={RouterLink}
                      to="/adminpane"
                      selected={location.pathname === '/' || location.pathname === '/adminpane'}
                      sx={{
                        borderRadius: 12,
                        mx: 2,
                        color: theme.palette.text.secondary,
                        '&.Mui-selected': {
                          backgroundColor: theme.palette.secondary.main,
                          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)', 
                          color: theme.palette.text.primary,
                          position: 'relative',
                          width: 'calc(100% + 40px)',
                          marginRight: '-40px',
                          borderRadius: '40px',
                          zIndex: 1,
                          '& .MuiListItemIcon-root, & .MuiListItemIcon-root .MuiSvgIcon-root': {
                            color: theme.palette.text.primary,
                          },
                        },
                      }}
                    >
                      <ListItemIcon sx = {{ 
                          minWidth: 30, 
                          mr: 1 
                      }}>
                        <AdminPanelSettings sx={{ 
                          color: theme.palette.text.secondary,
                          fontSize: 20
                          }} />
                      </ListItemIcon>
                      <ListItemText primary="Admin panel" />
                    </ListItemButton>
                  </ListItem>
                </List>
              </>
            
            )
            }
        </Drawer>
      );
    }
