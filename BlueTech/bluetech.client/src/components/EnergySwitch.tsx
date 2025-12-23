/**
 * @author Marte-Marie Rønningen
 * EnergySwitch
 * 
 * Komponent for å velge energitype
 * 
 * @param {EnergySwitchProps} props
 */
import React, { useEffect, useState } from 'react';
import { 
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Card,
  CardContent,
  Typography,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import theme from '../Theme';
// Definerer typen for energitypene
type EnergyType = 'kull' | 'vind' | 'strøm' | 'sol';
// Definerer typen for estimatene
interface EnergyEstimate {
  type: EnergyType;
  estimate: number;
}
interface EnergySwitchProps {
  initialType?: EnergyType;
  onTypeChange?: (newType: EnergyType) => void;
}

/*
 * Komponent for å velge energitype
 * 
 * Her skal det en del funksjonalitet til med tiden, men parametere er allerede satt. 
 * Det er også et dialogvindu som vises når brukeren velger en ny energitype, slik at man bekrefter et valg
 * før man gjør en endring. 
 * 
 */
const EnergySwitch: React.FC<EnergySwitchProps> = ({ initialType = 'strøm', onTypeChange }) => {
    const [selectedEnergy, setSelectedEnergy] = useState<EnergyType>(initialType);
    const [pendingEnergy, setPendingEnergy] = useState<EnergyType | null>(null);
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const [energyEstimates, setEnergyEstimates] = useState<EnergyEstimate[]>([]);
    const [suggestedEnergy, setSuggestedEnergy] = useState<EnergyType>('strøm');


  useEffect(() => {
//Erstattes med API kall når vi kommer dit
    const fetchEnergyData = async () => {
      const data: EnergyEstimate[] = [
        { type: 'kull', estimate: 70 },
        { type: 'vind', estimate: 85 },
        { type: 'strøm', estimate: 65 },
        { type: 'sol', estimate: 90 },
      ];
      setEnergyEstimates(data);

      // Beregning på høyeste estimat, vet ikke helt enda hvordan utregningen blir men prøver dette for nå
      const best = data.reduce((prev, curr) => (prev.estimate > curr.estimate ? prev : curr));
      setSuggestedEnergy(best.type);
    };

    fetchEnergyData();
  }, []);

  const handleEnergyChange = (
    event: React.MouseEvent<HTMLElement>,
    newEnergy: EnergyType | null
  ) => {
    if (newEnergy !== null && newEnergy !== selectedEnergy) {
      setPendingEnergy(newEnergy);
      setDialogOpen(true);
    }
  };
  const handleDialogConfirm = () => {
    if (pendingEnergy !== null) {
      setSelectedEnergy(pendingEnergy);
      onTypeChange && onTypeChange(pendingEnergy);
    }
    setPendingEnergy(null);
    setDialogOpen(false);
  };

  const handleDialogCancel = () => {
    setPendingEnergy(null);
    setDialogOpen(false);
  };


  return (
    <Box sx={{ maxWidth: 500, margin: 'auto', padding: 2 }}>
      <Typography variant="h6" gutterBottom sx={{ color: theme.palette.text.primary }}>
        Velg energitype for fabrikken
      </Typography>

      <ToggleButtonGroup
        value={selectedEnergy}
        exclusive
        onChange={handleEnergyChange}
        aria-label="Energitype"
        sx={{ 
            marginBottom: 2,
            '& .Mui-selected': {
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.text.secondary
            },
        }}
      >
        <ToggleButton value="kull">
          Kull
        </ToggleButton>
        <ToggleButton value="vind">
          Vind
        </ToggleButton>
        <ToggleButton value="strøm">
          Strøm
        </ToggleButton>
        <ToggleButton value="sol">
          Sol
        </ToggleButton>
      </ToggleButtonGroup>

      <Card variant="outlined">
        <CardContent>
          <Typography gutterBottom sx={{ color: theme.palette.text.primary }}>
            Energiestimater
          </Typography>
          {energyEstimates.map((energy) => (
            <Box 
              key={energy.type} 
              sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}
            >
              <Typography sx = {{ color: theme.palette.text.disabled}}>
                {energy.type.charAt(0).toUpperCase() + energy.type.slice(1)}
              </Typography>
              <Typography sx = {{ color: theme.palette.text.primary}}>
                {energy.estimate}
              </Typography>
            </Box>
          ))}
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Chip 
              label={`Anbefalt: ${suggestedEnergy.charAt(0).toUpperCase() + suggestedEnergy.slice(1)}`} 
              color="primary" 
            />
          </Box>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onClose={handleDialogCancel}>
        <DialogTitle>Bekreft energibytte</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Er du sikker på at du vil endre energitype fra{' '}
            {selectedEnergy.charAt(0).toUpperCase() + selectedEnergy.slice(1)} til{' '}
            {pendingEnergy ? pendingEnergy.charAt(0).toUpperCase() + pendingEnergy.slice(1) : ''}?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogCancel}>Avbryt</Button>
          <Button onClick={handleDialogConfirm} autoFocus>
            Bekreft
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EnergySwitch;
