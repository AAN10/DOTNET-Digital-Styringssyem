/**
 * @author Kjartan Øyen og Marte-Marie Rønningen
 * PowerplantDetail
 * 
 * Komponent for å vise dynamisk side for en bestemt powerplant
 * 
 * @param {PowerplantDetailProps} props
 */
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getPowerPlantById } from "../../services/powerplantApi";
import { Stack } from "@mui/material";
import ItemWithLabel from "../../components/ItemComponent";
import ProductionRate from "../../components/ProductionRate";
import FactorySwitch from "../../components/FactorySwitch";
import ArrowComp from "../../components/GaugeComp";
import CoalProductionDisplay from "../../components/Powerplant/CoalProductionDisplay";
import BatteryGauge from "../../components/Powerplant/BatteryGauge";
import ElectricityPriceChart from "../../components/Powerplant/PriceChart";



const PowerplantDetail = () => {
    const {id} = useParams();
    const [powerplant, setPowerplant] = useState<any>(null);

    console.log('id', id);
    // henter info om powerplant basert på id fra url
    useEffect(() => {
        if (id) {
            console.log('henter info om powerplant');
            getPowerPlantById(Number(id))
            .then(setPowerplant);
        };
    }, [id]);
    console.log('powerplant', powerplant);
    // hvis vi ikke har en powerplant, viser vi frem Loading
    if (!powerplant) {
        return <div>Loading...</div>;
    }

    // hvis vi har funnet info om powerplant, viser vi frem info om powerplant
    // dummy data for å hente batterygauge per nå
    return (
        <div>
            <h1>{powerplant.name}</h1>
            <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}>
                <ItemWithLabel label = "Plant name">
                    {powerplant.name}
                    {powerplant.id}
                </ItemWithLabel>  

           {powerplant.id == 6 && (
                <ItemWithLabel label = "Produksjon i gang"> 
                    <ProductionRate currentValue={powerplant.productionRate} maxValue={powerplant.maxProductionRate} />
                </ItemWithLabel>
            )}

                <ItemWithLabel label = "Status fabrikk">
                    <FactorySwitch factoryState={powerplant.isRunning} onChange={() => {}} />
                </ItemWithLabel>     
            </Stack>
            <br></br>
            <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}>
            {powerplant.id === 6 && (
                <ItemWithLabel label = "Produksjonskapasitet">
                    <CoalProductionDisplay value={powerplant.productionRate ?? 0} />
                </ItemWithLabel>
                )}


                <ItemWithLabel label = "Strøm på batteri">
                <BatteryGauge value={20} max={100} /> 
                </ItemWithLabel>

                <ItemWithLabel label = "Strømpriser marked">
                <ElectricityPriceChart /> 
                </ItemWithLabel>
            

            </Stack>
        </div>
    );
};

export default PowerplantDetail;
