/**
 * LiveProductionChart.tsx
 * @author: Abdallah Amidu Ndikumana
 * 
 * Komponent for å vise produksjonsdata i sanntid
 */

import { useEffect, useState } from "react";
import LineChartDisplay from "./LineChartDisplay";
import {
  getLatestProduction,
  getProductionsToday,
  ProductionDataPoint,
} from "../../services/latestProduction";

interface LiveProductionChartProps {
  factoryId: number;
}

const LiveProductionChart = ({ factoryId }: LiveProductionChartProps) => {
  const [xLabels, setXLabels] = useState<string[]>([]);
  const [dataPoints, setDataPoints] = useState<number[]>([]);
  const [lastTimestamp, setLastTimestamp] = useState<string | null>(null);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const todayProductions = await getProductionsToday(factoryId);
        const labels = todayProductions.map((p) =>
          new Date(p.productionDate).toLocaleTimeString()
        );
        const values = todayProductions.map((p) => p.quantity);

        setXLabels(labels);
        setDataPoints(values);

        if (todayProductions.length > 0) {
          setLastTimestamp(todayProductions.at(-1)?.productionDate || null);
        }
      } catch (err) {
        console.error("Feil ved lasting av dagens produksjoner:", err);
      }
    };

    const checkForNewProduction = async () => {
      try {
        const latest = await getLatestProduction(factoryId);
        const latestTime = latest.productionDate;

        if (latestTime !== lastTimestamp) {
          const label = new Date(latestTime).toLocaleTimeString();
          setXLabels((prev) => [...prev.slice(-19), label]);
          setDataPoints((prev) => [...prev.slice(-19), latest.quantity]);
          setLastTimestamp(latestTime);
        }
      } catch (err) {
        console.error("Feil ved henting av ny produksjon:", err);
      }
    };

    loadInitialData(); // hent all produksjon for i dag

    const interval = setInterval(checkForNewProduction, 60_000 * 30); // hver 30 min
    return () => clearInterval(interval);
  }, [factoryId, lastTimestamp]);

  return (
    <div>
      {dataPoints.length === 0 ? (
        <p>Venter på produksjonsdata...</p>
      ) : (
        <LineChartDisplay
          series={[{ data: dataPoints, label: "Produksjon (pcs)" }]}
          xLabels={xLabels}
        />
      )}
    </div>
  );
};

export default LiveProductionChart;
