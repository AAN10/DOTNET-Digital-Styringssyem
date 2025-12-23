/**
 * @author Kaisa Lien 
 * StackedBarChartCompHor
 * 
 * Komponent som viser et stablet søylediagram - horisontalt
 * 
 * @param {StackedChartProps} props  Datasett
 */
import { BarChart, ChartsReferenceLine } from '@mui/x-charts';

type StackedData = {
    y: string;          // Katergorinavn
    summary: string;    // Tillegsinfo til verktøytips
    P: number;          // Eksempelverdi
    K: number;          // Eksempelverdi
} 

interface StackedChartProps {
    data: StackedData[]
    title?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    colors?: string[];
    className?: string;
}

// Komponent som viser et stablet søylediagram - horisontalt
const StackedBarChartCompHor = ({data, title, xAxisLabel, yAxisLabel, colors = ['#1976d2', '#ff7300'],className }: StackedChartProps) => {
    // Henter alle nøklene utenom 'y' og 'summary'
    const keys = Object.keys(data[0] ?? {}).filter((k) => !['summary', 'y'].includes(k));
    return (
        <div className={className} style={{ width: '100%', height: '500px' }}>
           <h3>{title}</h3>
           <BarChart 
           layout="horizontal"
            dataset={data}
                xAxis={[{ scaleType: 'linear', label: xAxisLabel}]}
                yAxis={[{ scaleType: 'band', dataKey: 'y', label: yAxisLabel}]}
                series={keys.map((key, index) => ({
                    dataKey: key,
                    label: key,
                    stack: 'total',
                    color: colors[index % colors.length],
                }))}

                width={400}
                height={400}
                >
                <ChartsReferenceLine y={0}/>
            </BarChart>
        </div>
    );
};


export default StackedBarChartCompHor;