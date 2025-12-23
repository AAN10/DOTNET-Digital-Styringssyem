/**
 * @author Marte-Marie Rønningen
 * ProductionStoreSellComp
 * 
 * Komponent for å enten selge eller lagre produksjon eller strøm
 * 
 * @param {ProductionControlProps} props
 */
import React from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';

type ProductionControlProps = {
  productionCount: number;
  onSell: (productionCount: number) => void;
  onStore: (productionCount: number) => void;
};

const ProductionStoreSellComp: React.FC<ProductionControlProps> = ({
  productionCount,
  onSell,
  onStore,
}) => {
  const handleSell = () => onSell(productionCount);
  const handleStore = () => onStore(productionCount);

  return (
    <Card>
      <CardContent>
        <Typography>Siste produksjon</Typography>
        <Typography variant="h5">
          {productionCount} pcs ved siste produksjon
        </Typography>

        <Box display="flex" justifyContent="space-between" mt={2} gap={2}>
          <Button variant="contained" color="primary" onClick={handleSell}>
            Selg nå
          </Button>
          <Button variant="contained" color="primary" onClick={handleStore}>
            Legg på lager
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductionStoreSellComp;