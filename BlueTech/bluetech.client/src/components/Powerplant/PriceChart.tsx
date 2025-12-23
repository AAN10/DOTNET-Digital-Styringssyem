
/**
 * @author Kaisa Lien
 * ElectricityPriceChart
 * 
 * Viser et linjediagram for strømrpriser over tid
 * 
 */

import { Box, colors, Typography } from "@mui/material";
import LinjeChart from "../LineChartComp2";
import theme from "../../Theme";

const ElectricityPriceChart = () => {
    const xAxisData = [1, 2, 3 ,4 ,5];
    const seriesData = [
        {
            data: [0.9, 1.1, 1.4, 1.3, 1.8],
            color: theme.palette.primary.main
        },
    ];

    return (
        <Box sx={{width: '100%'}}>
           <LinjeChart xAxisData={xAxisData} seriesData={seriesData}/>
        </Box>
    );
};
export default ElectricityPriceChart;