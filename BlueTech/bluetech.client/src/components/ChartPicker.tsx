/**
 * @author Kaisa Lien
 * ChartPicker 
 * 
 * Komponent som lar brukeren velge mellom linjediagram, søylediagram og pai-diagram
 * @param {ChartPickerProps} props - Data og innstillinger for diagrammene
 */

import React, {useState} from "react";
import {MenuItem, Select, FormControl, InputLabel} from '@mui/material';
import LineChartComp from "./LineChartComponent";
import BarChartComp from "./BarChartComponent";
import PieChartComp from "./PieChartComponent";


interface ChartPickerProps {
    data: {x: number | string, y: number, summary: string}[];
    title?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    lineColor?: string;
}

// Viser en nedtrekksmeny for å velge diagramtype og rendrer valgt diagram med gitt data

const ChartPicker: React.FC<ChartPickerProps> = ({
    data,
    title = "Diagram",
    xAxisLabel = "X-akse",
    yAxisLabel= "Y-akse",
    lineColor = "#ff7300"
}) => {
const [selectedChart, setSelectedChart] = useState<string>('line');

return (
    <div style={{textAlign: 'center', margin: 'auto'}}>
        <FormControl sx={{minWidth: 150}} variant="standard">
            <InputLabel 
            id="chart-select-label"
            sx={{display: 'block', fontWeight: 'bold'}}>
            Velg diagramtype</InputLabel>
            <Select
                labelId="chart-select-label"
                value={selectedChart}
                onChange={(e)=> setSelectedChart(e.target.value)}
                sx={{fontSize: '14px', height: '36px'}}
                >
                <MenuItem value="line">Linjediagram</MenuItem>
                <MenuItem value="bar">Søylediagram</MenuItem>
                <MenuItem value="pie">Pai-diagram</MenuItem>

                </Select>
        </FormControl>

        {selectedChart === 'line' && <LineChartComp data={data} title={title} xAxisLabel={xAxisLabel} yAxisLabel={yAxisLabel} lineColor={lineColor}/>}
        {selectedChart === 'bar' && <BarChartComp data={data} title={title} xAxisLabel={xAxisLabel} yAxisLabel={yAxisLabel} lineColor={lineColor}/>}
        {selectedChart === 'pie' && <PieChartComp data={data} title={title}/>}
        </div>
);

};

export default ChartPicker;