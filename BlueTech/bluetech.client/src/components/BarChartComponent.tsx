/**
 * @author Kaisa Lien
 * BarChartComp
 * 
 * Søylediagram med verktøytips
 * @param {ChartProps} props
 */

import { BarChart, ChartsReferenceLine } from '@mui/x-charts';
import './BarChartComponent.css'

interface ChartProps {
    data: { x: number | string, y: number, summary: string}[];
    title?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    lineColor?: string;
    className?: string;
}

// Komponent som viser et søylediagram basert på MUI X Charts
const BarChartComp = ({data, title, xAxisLabel, yAxisLabel, lineColor, className }: ChartProps) => {
    return (
        <div className={className} style={{ width: '100%', height: '500px' }}>
           <h3>{title}</h3>
           <BarChart 
            dataset={data}
            grid={{horizontal: true}}
                xAxis={[{ scaleType: 'band', dataKey: 'x', label: xAxisLabel}]}
                yAxis={[{ scaleType: 'linear', label: yAxisLabel}]}
                series={[{ dataKey: 'y', label: yAxisLabel, color: lineColor, 
                    valueFormatter: (value) => {
                        const matchingData = data.find(item => item.y === value);
                        return matchingData ? `${value}°C (${matchingData.summary})` : `${value}°C`;
                }
                }]}

                width={400}
                height={400}
                >
                <ChartsReferenceLine y={0}/>
            </BarChart>
        </div>
    );
};


export default BarChartComp;