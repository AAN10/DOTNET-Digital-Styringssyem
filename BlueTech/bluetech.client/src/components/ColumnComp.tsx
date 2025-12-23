/**
 * @author Marte-Marie Rønningen
 * ColumnComp
 * 
 * Column chart
 * @param {ColumnTableProps} props
 */
import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
} from '@mui/material';
import { chartColors } from '../Theme';
/*
 * ColumnItem
 * Data for column chart
 */
interface ColumnItem {
  factory: string;
  stock: number;
  capacity: number;
}
/*
 * getStockColor
 * Henter en farge for stock basert på stock og kapasitet
 */
function getStockColor(stock: number, capacity: number) {
  const stockPercentage = stock / capacity;
  if (stockPercentage > 0.8) return 'secondary';
  if (stockPercentage > 0.6) return 'tertiary';
  if (stockPercentage > 0.4) return 'quartenary';
  if (stockPercentage > 0.2) return 'quinary';
  return 'septenary';
}
/* 
 * ColumnTableProps
 * Props for column chart
 * 
 */
interface ColumnTableProps {
  data: ColumnItem[];
  maxCapacity: number;
}


// Column chart med stock og kapasitet
const ColumnComp: React.FC<ColumnTableProps> = ({ data, maxCapacity }) => {
    const totalCapacity = data.reduce((acc, item) => acc + item.capacity, 0);
    const maxCapacityValue = (maxCapacity / 100) * totalCapacity; // beregne hva 100% kapasitet er
    const currentCapacity = data.reduce((acc, item) => acc + item.stock, 0);
    const remainingCapacity = maxCapacityValue - currentCapacity;
  
    return (
        <TableContainer component={Paper} elevation={1} sx={{ mx: 'auto' }}>
            <Table size = "small" padding="checkbox">
                <TableHead>
                <TableRow>
                    <TableCell sx = {{fontSize: 8}}>Factory</TableCell>
                    <TableCell sx = {{fontSize: 8}} align="right">Stock</TableCell>
                    <TableCell sx = {{fontSize: 8}}align="right">Capacity</TableCell>
                </TableRow>
            </TableHead>
        <TableBody> 
          {data.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.factory}</TableCell>
              <TableCell align="right">
                <Typography fontWeight={600} fontSize={10} width={40}>
                  {item.stock.toLocaleString()} pcs
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Box display="flex" alignItems="center">
                  <Box
                    height={20}
                    minWidth={40}
                    borderRadius={4}
                    margin={0.2}
                    bgcolor={chartColors[getStockColor(item.stock, item.capacity)]}
                    sx={{ overflow: 'hidden' }}
                  >
                    <Typography
                      color="text.secondary"
                      fontSize={10}
                      sx={{padding: 0.5, textAlign: 'center'}}
                    >
                      {((item.stock / item.capacity) * 100).toFixed(0)} %
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ColumnComp;
