/**
 * @author Kaisa Lien
 * LineChartComp
 * 
 * Komponent for å vise et linjediagram med tilpasset farge og tooltip
 * @param {ChartProps} props - Data og konfigurasjon for diagrammet
 */


import { LineChart} from '@mui/x-charts/LineChart';

interface ChartProps {
    data: { x: number | string, y: number, summary: string}[];
    title?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    lineColor?: string;
    className?: string;
}

// Linjediagram basert på data og valgfri tittel og akseetiketter
const LineChartComp = ({data, title, xAxisLabel, yAxisLabel, lineColor, className }: ChartProps) => {
    return (
        <div className={className}>
           <h3>{title}</h3>
           <LineChart 
            dataset={data}
                xAxis={[{ scaleType: 'point', dataKey: 'x', label: xAxisLabel}]}
                yAxis={[{ scaleType: 'linear', label: yAxisLabel}]}
                series={[{ dataKey: 'y', label: yAxisLabel, color: lineColor, 
                    valueFormatter: (value) => {
                        const matchingData = data.find(item => item.y === value);
                        return matchingData ? `${value}°C (${matchingData.summary})` : `${value}°C`;
                }
                }]}
                width={200}
                height={200}
           />

        </div>
    );
};


export default LineChartComp;