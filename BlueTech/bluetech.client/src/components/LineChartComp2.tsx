/**
 * @author Marte-Marie Rønningen
 * LineChartComp2
 * 
 * Line chart komponent
 * 
 * @param {LinjeChartProps} props
 */
import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import theme from '../Theme.tsx';
import {Box} from '@mui/material';


interface LinjeChartProps {
  xAxisData: number[];
  seriesData: { data: number[]; color: string }[];
}

export default function LinjeChart({ xAxisData, seriesData }: LinjeChartProps) {
  return (
    <Box sx={{ width: '100%', height: 300}}>
    <LineChart
      xAxis={[{ data: xAxisData }]}
      series={seriesData}
      height={300}
      sx={{color: theme.palette.text.secondary}}
    />
    </Box>
  );
}