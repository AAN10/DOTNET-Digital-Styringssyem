/**
 * @author Marte-Marie Rønningen
 * FactorySwitch
 * 
 * Komponent for å skru av og på fabrikker
 * 
 * @param {FactorySwitchProps} props
 * 
 */
import React from 'react';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import theme from '../Theme';

interface FactorySwitchProps {
  factoryState: boolean;
  onChange: (state: boolean) => void;
}

const FactorySwitch: React.FC<FactorySwitchProps> = ({ factoryState, onChange }) => {
  const [switchChecked, setSwitchChecked] = React.useState(factoryState);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [pendingState, setPendingState] = React.useState<boolean | null>(null);

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setSwitchChecked(event.target.checked);
    onChange(event.target.checked);
  };
// Lager dialog for bekreftelse av endring, og setter pendingState til null etter bekreftelse
  const handleDialogConfirm = (): void => {
    if (pendingState !== null) {
      setSwitchChecked(!!pendingState);
      onChange(pendingState);
    }
    setDialogOpen(false);
  };

  const handleDialogCancel = (): void => {
    setPendingState(null);
    setDialogOpen(false);
  };

  return (
    <div>
      <FormControlLabel
        sx={{ color: theme.palette.text.primary }}
        control={
          <Switch
            checked={switchChecked}
            onChange={handleSwitchChange}
            color="primary"
          />
        }
        label={switchChecked ? "Fabrikk på" : "Fabrikk av"}
      />

      <Dialog
        open={dialogOpen}
        onClose={handleDialogCancel}
      >
        <DialogTitle>Bekreft ditt valg</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: theme.palette.text.primary }}>
            Er du sikker på at du vil skru fabrikken {pendingState ? "på" : "av"}?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogCancel}>Avbryt</Button>
          <Button onClick={handleDialogConfirm} autoFocus>
            Bekreft
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default FactorySwitch;