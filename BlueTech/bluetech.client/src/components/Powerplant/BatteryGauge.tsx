/**
 * @author Kaisa Lien
 * BatteryGauge
 * 
 * Halvsirkel som viser batteriprosent
 * @param {number} value - nåværende lagret strøm
 * @param {number} max - maksimal kapasitet
 */


import { Box, Stack, Typography} from "@mui/material";
import { Gauge } from "@mui/x-charts";
import { useTheme } from "@mui/material";

const BatteryGauge = ({ value, max }: {value: number, max: number }) => {
    const theme = useTheme();
    const percentage = Math.min(Math.round((value /max) * 100), 100);

    return (
        <Box sx={{ width: '100%', maxWidth: 350, mx: 'auto', mt: 5,  aspectRatio: '2 / 1', position: 'relative'}}>
            <Gauge
            cornerRadius="50%"
            value={percentage}
                startAngle={-90}
                endAngle={90}
                sx={{
                    width: '100%',
                    height: '100%',
                    color: theme.palette.secondary.main,
                    '& text': { display: 'none'}
                }}
            />
            <Typography
            variant="h6"
            sx={{
                position: 'absolute',
                bottom: 10,
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: 25,
                color: theme.palette.primary.main
            }}
            >
                {percentage}%
            </Typography>
            </Box>
  

    );
};

export default BatteryGauge;