
/**
 * @author Kaisa Lien
 * ProductionSlider
 * 
 * Slider komponent for å vise og justere produksjonskapasitet
 * 
 * @param {function} onUpdated - valgfri callback som kalles etter oppdatering
    
 }}
 */

import { useEffect, useState } from "react";
import { Slider, Typography, Box, Button } from "@mui/material";
import { useParams } from "react-router-dom";
import { updateProductionRate, getProductionRate } from "../../services/powerplantApi";

// Justerbar slider for produksjonskapasitet til en powerplant
const ProductionSlider = ({ onUpdated }: {onUpdated?: () => void }) => {
    const { id } = useParams();
    const [rate, setRate] = useState<number>(0);
    const [newRate, setNewRate] = useState<number | null>(null);

    // Hent produksjonsrate 
    useEffect(() => {
        if (!id) return;
        const numericId = parseInt(id);
        if (isNaN(numericId)) return;

        getProductionRate(numericId).then((data) => {
            setRate(data.productionRate);
            setNewRate(data.productionRate);
        });
    }, [id]);

    // Oppdater ny rate når slider flyttes
    const handleChange = (_: Event, value: number | number[]) => {
        if (typeof value === "number") setNewRate(value);
    };

    // Lagre ny rate til backend
    const handleSubmit = () => {
        if (!id || newRate === null) return;
        const numericId = parseInt(id);
        if (isNaN(numericId)) return;

        console.log("Sumbit clicked. New rate:", newRate);

        updateProductionRate(numericId, newRate).then(() => {
            console.log("Backend Updated");
            setRate(newRate);
            setNewRate(null);
            if (onUpdated) onUpdated();
        });
        
    };

    return (
        <Box sx={{ p: 2}}>
            <Typography variant="h6">Produksjonskapasitet</Typography>
            <Typography variant="body2">Gjeldende: {rate}%</Typography>
            <Slider
            value={newRate ?? rate}
            onChange={handleChange}
            aria-labelledby="produksjon-slider"
            step={1}
            min={0}
            max={100}
            />
            <Button onClick={handleSubmit} variant="contained" sx={{ mt: 1}} disabled={newRate === rate || newRate === null}>
            Oppdater
            </Button>
        </Box>
    );
};

export default ProductionSlider;