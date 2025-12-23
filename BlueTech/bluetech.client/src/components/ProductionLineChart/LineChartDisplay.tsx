import { LineChart } from '@mui/x-charts';
import theme from '../../Theme';
import { chartColors } from '../../Theme';

interface LineChartDisplayProps {
  series: { data: number[]; label:string }[];
  xLabels: string[];
}

const LineChartDisplay = ({ series, xLabels}: LineChartDisplayProps) => {
    return (
        <>
        {series.length > 0 ? (
            <LineChart
                xAxis={[{ scaleType: 'point', data: xLabels }]}
                series={series.map((serie, index) => ({
                ...serie,
                color: [chartColors.secondary, chartColors.quartenary, chartColors.septenary][index % 3],
                }))}
                width={400}
                height={300}
                sx={{color: theme.palette.text.secondary}}
            />
          ):(
            <p>Ingen data tilgjengelig</p>
          )}
        </>
    );
  }

export default LineChartDisplay;