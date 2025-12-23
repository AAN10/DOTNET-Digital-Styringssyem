/**
 * LiveProductionChart.tsx
 * @author: Abdallah Amidu Ndikumana
 * 
 * Komponent for å lager kapasitet til fabrikken og produkt-antall i lageret
 */

import { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts";
import { getStorageByFactory } from "../services/getStorageByFactory";
import { Storage } from "../models/Storage";
import theme from "../Theme";

interface StorageGaugeProps {
  factoryId: number;
}

const StorageGauge = ({ factoryId }: StorageGaugeProps) => {
  const [storage, setStorage] = useState<Storage | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const result = await getStorageByFactory(factoryId);
      setStorage(result);
    };
    fetchData();
  }, [factoryId]);

  if (!storage) return <p>Henter lagerdata...</p>;

  const current = storage.quantity;
  const max = storage.storageCapacity;

  return (
    <div>
      <PieChart
        series={[
          {
            data: [
              { id: 0, value: current, color: theme.palette.primary.main },
              { id: 1, value: max - current, color: "lightgray" },
            ],
            innerRadius: 60,
            outerRadius: 80,
            startAngle: -90,
            endAngle: 90,
            paddingAngle: 2,
          },
        ]}
        width={300}
        height={200}
        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
      />
      <Typography variant="body2" align="center">
        Lagret: {current} / {max}
      </Typography>
    </div>
  );
};

export default StorageGauge;
