/**
 * @author Marte-Marie Rønningen
 * ReusableGauge
 * 
 * Komponent for å vise gauger
 * 
 * @param {GaugeProps} props
 */
import {
  GaugeContainer,
  GaugeValueArc,
  GaugeReferenceArc,
  useGaugeState,
} from '@mui/x-charts/Gauge';
import { theme } from '../Theme';


function CenterLabel({ label }: { label: string }) {
  const { cx, cy } = useGaugeState();
  
  return (
    <text
      x={cx}
      y={cy}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={24}
      fontWeight="bold"
    >
      {label}
    </text>
  );
}

export function ReusableGauge({
  currentValue = 75,
  maxValue = 100,
  label = '%',
  width = 200,
  height = 200,
}) {

  const percentageValue = (currentValue / maxValue) * 100;

  return (
    <GaugeContainer
      width={width}
      height={height}
      startAngle={-90}
      endAngle={90}
      value={percentageValue}
      innerRadius="100%"
      outerRadius="90%"
      cornerRadius={10}

    >
      <GaugeReferenceArc stroke={theme.palette.secondary.main} strokeWidth={12} />
      <GaugeValueArc stroke={theme.palette.primary.main} strokeWidth={12} />
      <CenterLabel label={`${percentageValue.toFixed(0)}${label}`}/>
    </GaugeContainer>
  );
}
