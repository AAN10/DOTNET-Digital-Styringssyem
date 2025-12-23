/**
 * @author Kaisa Lien 
 * StackedBarChartComo
 * 
 * Komponent som viser et stablet søylediagram
 * 
 * @param {StackedChartProps} props  Datasett
 */
import { BarChart, ChartsReferenceLine } from '@mui/x-charts';

type StackedData = {
    x: string;
    summary: string;
} & Record<'P' | 'K' | 'I', number>;

interface StackedChartProps {
    data: StackedData[]
    title?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    colors?: string[];
    className?: string;
}

// Komponent for stablet søylediagram
const StackedBarChartComp = ({data, title, xAxisLabel, yAxisLabel, colors = ['#1976d2', '#ff7300', '#8e44ad'],className }: StackedChartProps) => {
    // Henter alle nøklene utenom 'x' og 'summary' 
    const keys = Object.keys(data[0] ?? {}).filter(k => k !== 'x' && k !== 'summary');
    return (
        <div className={className} style={{ width: '100%', height: '500px' }}>
           <h3>{title}</h3>
           <BarChart 
            dataset={data}
                xAxis={[{ scaleType: 'band', dataKey: 'x', label: xAxisLabel}]}
                yAxis={[{ scaleType: 'linear', label: yAxisLabel}]}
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


export default StackedBarChartComp;