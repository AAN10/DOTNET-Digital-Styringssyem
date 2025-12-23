/**
 * Komponent som viser linjegraf for energiproduksjon mellom to tidspunkter
 * Returnerer linjegraf eller loader
 * @author Kjartan Øyen
 */

import { use, useState, useEffect } from 'react';
import TimeRangeSelector from './TimeRangeSelector';
import LineChartDisplay from './LineChartDisplay';
import { getEnergyProductionByTimeAsync } from '../../services/energyProductionsApi';
import { getPowerPlantById } from '../../services/powerplantApi';

type RawEnergyData = {
    powerPlantId: number;
    producedAt: string;
    producedAmount: number;
};
type LineChartData = {
    data: number[];
    label: string;
};

const EnergyProductionLineChart = () => {
    const now = new Date();
    const [to, setTo] = useState<string | null>(now.toISOString());
    const [from, setFrom] = useState<string | null>(new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString());
    const [data, setData] = useState<LineChartData[]>([]);
    const [xLabels, setXLabels] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    
    
    const fetchTimeRange = (from: string, to: string) => {
        setFrom(from);
        setTo(to);
        setLoading(true);
        console.log(from, to);
    };

    useEffect(() => {
        if(!from || !to) return;

        const fetchEnergyProduction = async (from: string, to: string) => {
            //console.log("fetchEnergyProduction");
            const rawData = await getEnergyProductionByTimeAsync(from, to);
            //console.log("rawData", rawData);
            const { xLabelsbuild, dataSeries } = await formatChartData(rawData);   
            setData(dataSeries);
            setXLabels(xLabelsbuild);

            setLoading(false);
            //console.log("dataSeries", dataSeries);
            //console.log("xLabels", xLabels);
        };

        fetchEnergyProduction(from, to); 
    }, [from]);

    const formatChartData = async (rawData: RawEnergyData[]): Promise< { xLabelsbuild: string[], dataSeries: any[] }> => {
        // Grupper data etter sourceId
        const grouped: { [sourceId: number]: {x: string, y: number }[] } = [];
        
        rawData.forEach((entry) => {
            const id = entry.powerPlantId;
            if (!grouped[id]) {
                grouped[id] = [];
            }
            grouped[id].push({ 
                x: new Date(entry.producedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                y: entry.producedAmount 
            });
        });

        // finner alle umike ider
        const uniqueIds = Object.keys(grouped).map(id => Number(id));

        //console.log("uniqueIds", uniqueIds);
        // henter navn på de unike idene
        const names = await fetchNamesForSources(uniqueIds);

        //console.log("names", names);

        // Sett opp xLabels fra første serie (vi antar at alle seriene har samme tidspunkter)
        const firstSeries = Object.values(grouped)[0];
        const xLabelsbuild = firstSeries.map((point) => point.x);

        // Bygg dataseriene
        const dataSeries = Object.entries(grouped).map(([sourceId, points]) => ({
            data: points.map((p) => p.y), // bare y-verdier
            label: names[Number(sourceId)] || `Kilde ${sourceId}`,
        }));

        //console.log("dataSeries", dataSeries);
        
        return { xLabelsbuild, dataSeries };
    };

    const fetchNamesForSources = async (ids: number[]): Promise<{ [id: number]: string }> => {
        const namesMap: { [id: number]: string } = {};
    
        for (const id of ids) {
            try {
                // Hent info om powerplant for hver id legger navn i map
                const powerPlant = await getPowerPlantById(id); 
                namesMap[id] = powerPlant.name;
            } catch (error) {
                console.error(`Klarte ikke hente navn for id ${id}`, error);
            }
        }
        // returnerer map med navn
        return namesMap;
    };

    return (
        <div>
            <TimeRangeSelector onRangeSelect={fetchTimeRange} />
            {loading ? <p>Loading...</p> : <LineChartDisplay series={data} xLabels={xLabels} />}
        </div>
    )
}

export default EnergyProductionLineChart;