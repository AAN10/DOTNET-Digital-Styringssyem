/**
 * @author Marte-Marie Rønningen
 * BarChartComp2
 * 
 * Bar chart komponent
 * 
 * @param {BarKomponentProps} props
 * 
 */
import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
/*
 * BarKomponentProps
 * xAxisData: data for xAxis
 * seriesData: data for series
 * Props for BarKomponent
*/
interface BarKomponentProps {
  xAxisData: string[];
  seriesData: { data: number[]; color: string }[];
}

export default function BarKomponent({ xAxisData, seriesData }: BarKomponentProps) {
  return (
    <BarChart
      xAxis={[{ scaleType: 'band', data: xAxisData }]}
      series={seriesData}
      width={500}
      height={300}
    />
  );
}
