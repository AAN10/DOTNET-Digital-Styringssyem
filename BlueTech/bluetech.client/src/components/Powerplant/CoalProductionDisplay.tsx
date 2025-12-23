
/**
 * @author Kaisa Lien
 * CoalProductionDisplay
 * 
 * Viser produksjonskapasitet for kullkraftverk
 * @param {number} value - nåværende produksjonskapasitet i prosent (0-100)
 */
import { Box, Typography, Slider } from "@mui/material";

const CoalProductionDisplay = ({ value }: { value: number }) => {
    return (
        <Box sx={{ p: 2}}> 
        <Typography variant="h6" sx={{ mb: 1 }}>Produksjonskapasitet</Typography>
        <Slider
            value={value}
            min={0}
            max={100}
            disabled
            aria-label="Produksjonskapasitet"
        />
        <Typography variant="body2" align="center">{value}%</Typography>
        </Box>
    );
};
export default CoalProductionDisplay;