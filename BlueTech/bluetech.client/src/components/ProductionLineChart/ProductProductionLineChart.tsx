/**
 * Komponent som viser linjegraf for produktproduksjon mellom to tidspunkter
 * Returnerer linjegraf eller loader
 * @author Kjartan Øyen
 */

import { use, useState, useEffect } from 'react';
import TimeRangeSelector from './TimeRangeSelector';
import LineChartDisplay from './LineChartDisplay';
import { getProductionsBetweenDates } from '../../services/ProductionService';
import { getFactoryById } from '../../services/factoryApi';

type RawProductionData = {
    factoryId: number;
    productionDate: string;
    quantity: number;
};
type LineChartData = {
    data: number[];
    label: string;
};

const ProductProductionLineChart = () => {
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

        const fetchProductProduction = async (from: string, to: string) => {
            //console.log("fetchProductProduction");
            const rawData = await getProductionsBetweenDates(from, to);
            //console.log("rawData", rawData);
            const { xLabelsbuild, dataSeries } = await formatChartData(rawData);   
            setData(dataSeries);
            setXLabels(xLabelsbuild);

            setLoading(false);
            //onsole.log("dataSeries", dataSeries);
            //console.log("xLabels", xLabels);
        };

        fetchProductProduction(from, to); 
    }, [from]);

    const formatChartData = async (rawData: RawProductionData[]): Promise< { xLabelsbuild: string[], dataSeries: any[] }> => {
        // Grupper data etter sourceId
        const grouped: { [sourceId: number]: {x: string, y: number }[] } = [];
        
        rawData.forEach((entry) => {
            const id = entry.factoryId;
            if (!grouped[id]) {
                grouped[id] = [];
            }
            grouped[id].push({ 
                x: new Date(entry.productionDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                y: entry.quantity 
            });
        });

        // finner alle umike ider
        const uniqueIds = Object.keys(grouped).map(id => Number(id));

        //console.log("uniqueIds", uniqueIds);
        // henter navn og max produksjon på de unike idene
        const factories = await fetchFactoryInfo(uniqueIds);

        // endrer produksjons verdi til prosent av max produksjon
        for (const [sourceId, points] of Object.entries(grouped)) {
            const maxProduction = factories[Number(sourceId)].maxProduction;
            for (let i = 0; i < points.length; i++) {
                points[i].y = (points[i].y / maxProduction) * 100;
            }
        }

        //console.log("factories", factories);

        // Sett opp xLabels fra første serie (vi antar at alle seriene har samme tidspunkter)
        const firstSeries = Object.values(grouped)[0];
        const xLabelsbuild = firstSeries.map((point) => point.x);

        // Bygg dataseriene
        const dataSeries = Object.entries(grouped).map(([sourceId, points]) => ({
            data: points.map((p) => p.y), // bare y-verdier
            label: factories[Number(sourceId)].name || `Kilde ${sourceId}`,
        }));

        //console.log("dataSeries", dataSeries);
        
        return { xLabelsbuild, dataSeries };
    };

    // returnerer både id, navn og max produksjon
    const fetchFactoryInfo = async (ids: number[]): Promise<{ [id: number]: { name: string, maxProduction: number } }> => {
        const factoryMap: { [id: number]: { name: string, maxProduction: number } } = {};
    
        for (const id of ids) {
            try {
                // Hent info om fabrikk for hver id legger info i map tar også vekk "BlueTech " og "Factory" slika t linje diagrammet ikke har for store navn
                const factory = await getFactoryById(id); 
                factoryMap[id] = { name: factory.name.replace("BlueTech ", "").replace("Factory", ""), maxProduction: factory.maxProductionCapacity };
            } catch (error) {
                console.error(`Klarte ikke hente navn for id ${id}`, error);
            }
        }
        // returnerer map med navn
        //console.log("factoryMap", factoryMap);
        return factoryMap;
    };

    return (
        <div>
            <TimeRangeSelector onRangeSelect={fetchTimeRange} />
            {loading ? <p>Loading...</p> : <LineChartDisplay series={data} xLabels={xLabels} />}
        </div>
    )
}

export default ProductProductionLineChart;