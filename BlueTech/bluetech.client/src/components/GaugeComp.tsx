/**
 * @author Marte-Marie Rønningen
 * GaugeComp
 * 
 * Komponent for å vise gauger
 *
 * @param {GaugeProps} props
 */
import {
  Box,
  CircularProgress,
  Typography,

} from "@mui/material";
import { chartColors } from "../Theme";
import { theme } from "../Theme";

interface GaugeProps {
  label: string;
  total: number;
  current: number;
  size?: number;
  thickness?: number;
}

const Gauge: React.FC<GaugeProps> = ({
  label,
  total,
  current,
  size = 80,
  thickness = 8,
}) => {

  // Velg farge ut fra verdi
  const getColor = (v: number) => {
    if (v > 80) return chartColors.primary;
    if (v > 50) return chartColors.quinary;
    return theme.palette.primary.main;
  };

  const value = (current / total) * 100;
  const color = getColor(value);

  return (
    <Box textAlign="center">
      <Box
        position="relative"
        display="inline-flex"
        width={size}
        height={size}
      >
        <CircularProgress
          variant="determinate"
          value={100}
          size={size}
          thickness={thickness}
          sx={{
            color: theme.palette.text.disabled,
          }}
        />
        <CircularProgress
          variant="determinate"
          value={value}
          size={size}
          thickness={thickness}
          sx={{
            position: 'absolute',
            left: 0,
            top: 0,
            color: color,
            transition: 'all 0.8s ease-out',
          }}
        />
        <Box
          position="absolute"
          top={0}
          left={0}
          bottom={0}
          right={0}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Typography
            variant="h6"
            component="div"
            color={color}
            fontWeight={600}
          >
            {Math.round(value)}%
          </Typography>
        </Box>
      </Box>
      <Typography mt={1}>
        {label}
      </Typography>
    </Box>
  );
};

export default Gauge;