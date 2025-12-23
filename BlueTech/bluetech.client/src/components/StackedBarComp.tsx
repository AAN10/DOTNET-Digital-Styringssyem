/**
 * 
 * @author Marte-Marie Rønningen
 * StackedBarChart
 * 
 * Stacked bar chart komponent med 3 ulike nivåer
 * 
 * @param {StackedBarChartProps} props
 */
import * as React from 'react';
import { useTheme } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';

export interface FactoryLevel {
  name: string;
  levels: [number, number, number]; // [nivå1, nivå2, nivå3]
}

interface StackedBarChartProps {
  data: FactoryLevel[];
  height?: number;
}

const StackedBarChart: React.FC<StackedBarChartProps> = ({
  data,
  height = 200,
}) => {
  const theme = useTheme();

  // Kategorier på x-aksen
  const categories = data.map((d) => d.name);

  // Henter ut tre serier, én for hvert nivå,
  // alle med samme `stack`‐verdi for å stable dem
  const series = [
    {
      data: data.map((d) => d.levels[0]),
      stack: 'total',
      name: 'Nivå 1',
      color: theme.palette.primary.light,
      params: data.map((d) => ({ label: 'Param 1', value: d.levels[0] })),
    },
    {
      data: data.map((d) => d.levels[1]),
      stack: 'total',
      name: 'Nivå 2',
      color: theme.palette.primary.main,
      params: data.map((d) => ({ label: 'Param 2', value: d.levels[1] })),
    },
    {
      data: data.map((d) => d.levels[2]),
      stack: 'total',
      name: 'Nivå 3',
      color: theme.palette.primary.dark,
      params: data.map((d) => ({ label: 'Param 3', value: d.levels[2] })),
    },
  ];

  return (
    <BarChart
      height={height}
      xAxis={[{ scaleType: 'band', data: categories }]}
      yAxis={[{}]}
      series={series}
      width={300}
      margin={{ top: 16, right: 24, left: 24, bottom: 32 }}
    />
  );
};

export default StackedBarChart;