/**
 * @author Marte-Marie Rønningen og Kjartan Øyen
 * FactoryOverviewComp
 * 
 * Komponent for å vise oversikt over fabrikker
 * 
 * @param {FactoryOverviewProps} props
 */

import * as React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import FactoryIcon from '@mui/icons-material/Factory';
import { getFactories } from '../services/FactoryService';
import { useEffect, useState } from 'react';

interface Factory {
  id: number;
  name: string;
  isRunning: boolean;
}


// Viser en horisontal oversikt over fabrikker med ikon, navn og På/Av-status.
const FactoryOverview = () => {

    const isIpad = window.matchMedia("(max-width: 1024px)");
    const iconSize = isIpad.matches ? 20 : 30;

    const [factories, setFactories] = useState<{ [key: number]: Factory }>({});
    //console.log("factories", Object.keys(factories).length);
    // henter data som fabrikke kjører eller ikke
    useEffect(() => {
        const fetchFactories = async () => {
            const res: Factory[] = await getFactories();
            console.log("res in factory overview", res);
            const factoryMap: { [key: number]: Factory } = {};
            res.forEach((factory) => {
                factoryMap[factory.id] = factory;
            });
            setFactories(factoryMap);
            console.log("factories after set", Object.keys(factories).length);
        };
        fetchFactories();
    }, []);

    if(Object.keys(factories).length === 0) return <Typography>Loading...</Typography>;

    return (
      <Box
        display="flex"
      > 
        { // hvis factories tabellen er tom returnerer vi loading 
        Object.keys(factories).map((factory) => {
          const f = factories[Number(factory)];
          console.log("f", f);
          return (
            <div>
            <Stack>
                <Typography
                variant="body2"
                fontWeight={600}
                sx={{ mt: 0.5, textAlign: 'center', paddingRight: 1 }}
                >
                    {f.name.replace("BlueTech ", "").replace("Factory", "")}
                </Typography>
            </Stack>
            <Stack alignItems={'center'}>
                <FactoryIcon sx={{ color: f.isRunning ? 'primary.main' : 'text.disabled', fontSize: iconSize}} />
                    <Typography
                        variant="caption"
                        sx={{ color: f.isRunning ? 'primary.main' : 'text.disabled', textTransform: 'uppercase' }}
                    >
                        {f.isRunning ? 'På' : 'Av'}
                    </Typography>
            </Stack>
            </div>
          );
        })}
      </Box>
    );
  };

export default FactoryOverview;
