/**
 * @author Kaisa Lien
 * PieChartComp
 * 
 * Viser et pai-diagram med tilhørende legende under
 * @param {ChartProps} props - Data og valgfri tittel/styling
 */

import { PieChart } from '@mui/x-charts';


interface ChartProps {
  data: { x: number | string; y: number; summary: string }[];
  title?: string;
  className?: string;
}


// Komponent som rendrer et pai-diagram basert på innsendt data
const PieChartComp = ({ data, title, className }: ChartProps) => {
  // Mapper data til riktig format
  const chartData = data.map((item) => ({
    id: item.x,
    value: item.y,
    label: `${item.x}`,
  }));

  return (
    <div className={className}>
      <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>{title}</h3>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{ flexShrink: 0, width: '100%' }}>
          <PieChart
            series={[{ data: chartData, innerRadius: 0, outerRadius: 120 }]}
            width={400}
            height={400}
            slotProps={{
              legend: {
                direction: 'row',
                position: { vertical: 'bottom', horizontal: 'middle' },
                itemMarkWidth: 15,
                itemGap: 10,
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PieChartComp;