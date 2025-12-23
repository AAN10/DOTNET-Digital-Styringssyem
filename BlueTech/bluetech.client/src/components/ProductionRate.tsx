/**
 * @author Marte-Marie Rønningen
 * ProductionRateControl
 * 
 * Komponent for å kontrollere produksjonsrate
 * 
 * @param {ProductionRateControlProps} props
 */
import React, { useState } from 'react';
import {
  Box,
  Slider,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
} from '@mui/material';
import theme from '../Theme';

interface ProductionRateControlProps {
  currentValue: number;
  maxValue: number;
  onConfirm?: (newValue: number) => void;
}

const ProductionRate: React.FC<ProductionRateControlProps> = ({
  currentValue,
  maxValue,
  onConfirm,
}) => {
  const [productionRate, setProductionRate] = useState<number>(currentValue);
  const [tempRate, setTempRate] = useState<number>(currentValue);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);

  // For fargeendring på slideren
  const hue = Math.round((1 - tempRate / maxValue) * 120);
  const sliderColor = `hsl(${hue}, 100%, 50%)`;

  // Referanseverdier for slideren
  const marks = [
    { value: 0, label: '0' },
    { value: maxValue / 2, label: `${maxValue / 2}` },
    { value: maxValue, label: `${maxValue}` },
  ];
// Funksjon for å endre produksjonsrate i selve slider
  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    const value = typeof newValue === 'number' ? newValue : newValue[0];
    setTempRate(value);
  };
  // Funksjon for å endre produksjonsrate i inputfelt
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    setTempRate(value);
  };
// Funksjon foråpne dialog for bekreftelse
  const openDialog = () => {
    setDialogOpen(true);
  };
// Funksjon for handle bekreftelse av endring og lukking av dialog
  const handleDialogConfirm = () => {
    setProductionRate(tempRate);
    setDialogOpen(false);
    onConfirm && onConfirm(tempRate);
  };
// Funksjon for lukking av dialog uten bekreftelse
  const handleDialogCancel = () => {
    setTempRate(productionRate);
    setDialogOpen(false);
  };
// Selve komponenten
  return (
    <Box sx={{ width: 300, margin: '0 auto', textAlign: 'center' }}>
      <Typography variant="h6" gutterBottom sx={{color: theme.palette.text.primary}}>Sett produksjonsrate</Typography>
      <Slider
        value={tempRate}
        onChange={handleSliderChange}
        aria-labelledby="production-rate-slider"
        valueLabelDisplay="auto"
        min={0}
        max={maxValue}
        marks={marks}
        sx={{

          color: sliderColor,
          '& .MuiSlider-thumb': {
            backgroundColor: sliderColor,
          },
          '& .MuiSlider-track': {
            backgroundColor: sliderColor,
          },
        }}
      />
      <TextField
        type="number"
        value={tempRate}
        onChange={handleInputChange}
        inputProps={{ min: 0, max: maxValue }}
        sx={{ mt: 2, mb: 2, color: theme.palette.text.primary }}
      />
      <Typography variant="body2" sx={{ color: theme.palette.text.primary }}>
        {`Produksjonsrate: ${tempRate} / ${maxValue}`}
      </Typography>
      <Button variant="contained" color="primary" onClick={openDialog} sx={{ mt: 2 }}>
        Bekreft
      </Button>

      <Dialog open={dialogOpen} onClose={handleDialogCancel}>
        <DialogTitle>Bekreft ditt valg</DialogTitle>
        <DialogContent>
          <DialogContentText color= {theme.palette.text.primary}>
            Er du sikker på at du vil sette produksjonsraten til {tempRate}?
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

export default ProductionRate;
