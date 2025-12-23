/**
 * @author Marte-Marie Rønningen
 * DifferComp
 * 
 * Komponent for å vise differanse mellom kostnad og inntekt
 * 
 * @param {DifferComp} props
 */
import * as React from 'react';
import {
  Box,
  Typography,
  Stack,
  LinearProgress,
  useTheme,
} from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { chartColors } from '../Theme';

interface DifferComp {
  cost: number;
  revenue: number;
}
// Selve komponenten for differansen, som viser forskjellen mellom kostnad og inntekt
const DifferComp: React.FC<DifferComp> = ({ cost, revenue }) => {
  const theme = useTheme();
  const diff = revenue - cost;
  const isProfit = diff >= 0;
  const percentage = cost > 0 ? (diff / cost) * 100 : 0;

  // Finn maksimalverdi for skalering av progress-barene
  const max = Math.max(cost, revenue);

  return (
    <div>
      <Stack spacing={-0.2} mb={1}>
        <Box>
          <Typography variant="caption" color="text.primary">
            Revenue
          </Typography>
          <Typography
            fontSize={12}
            color="primary.main"
            fontWeight={600}
          >
            ${revenue.toLocaleString()}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={(revenue / max) * 100}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: theme.palette.success.light,
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                transition: 'width 800ms ease-out',
                background: `linear-gradient(90deg, ${chartColors.septenary}, ${chartColors.quinary})`,
              },
            }}
          />
        </Box>

        <Box>
          <Typography variant="caption" color="text.primary">
            Cost
          </Typography>
          <Typography
            fontSize={12}
            color="primary.main"
            fontWeight={600}
          >
            ${cost}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={(cost / max) * 100}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: chartColors.primary,
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                transition: 'width 800ms ease-out',
                background: `linear-gradient(90deg, ${chartColors.primary}, ${chartColors.quartenary})`,
              },
            }}
          />
        </Box>
      </Stack>

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={1}
      >
        {isProfit ? (
          <ArrowUpwardIcon color="primary" />
        ) : (
          <ArrowDownwardIcon color="primary" />
        )}
        <Typography
          color={theme.palette.primary.main}
          fontWeight={700}
        >
          {isProfit ? '+' : '-'}${Math.abs(diff)} (
          {percentage.toFixed(1)}%)
        </Typography>
      </Stack>
      </div>
  );
};

export default DifferComp;
