/**
 * @author Kjartan Øyen og Marte-Marie Rønningen
 * FactoryDetail
 * 
 * Komponent for å vise dynamisk side for en bestemt fabrikke
 * 
 * @param {FactoryDetailProps} props
 */
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getFactoryById } from "../../services/factoryApi";
import ItemWithLabel from "../../components/ItemComponent";
import ProductionRate from "../../components/ProductionRate";
import { changeFactoryProductiongRate, shutDownFactory, startUpFactory } from "../../services/FactoryService";
import FactorySwitch from "../../components/FactorySwitch";
import { useAuth } from "../../context/AuthContext";
import ProductionStoreSellComp from "../../components/ProductionStoreSellComp";
import { Stack } from "@mui/material";
import EnergySwitch from "../../components/EnergySwitch";
import LiveProductionChart from "../../components/ProductionLineChart/LiveProductionChart";
import StorageGauge from "../../components/StorageGauge";
import ExportFactoryCsvButtonSingle from "../../components/ExportFactoryCsvButtonSingle";


const FactoryDetail = () => {
    const {id} = useParams();
    const [factory, setFactory] = useState<any>(null);
    const roleId = useAuth().roleId;

    console.log('id', id);
    // henter info om factory basert på id fra url
    useEffect(() => {
        if (id) {
            // måtte sette factory til null, ellers husker den tidligere data
            setFactory(null);
            console.log('henter info om factory');
            getFactoryById(Number(id))
            .then(setFactory);
        };
    }, [id]);
    console.log('factory', factory);
    // hvis vi ikke har en factory, viser vi frem Loading
    if (!factory) {
        return <div>Loading...</div>;
    }

    const handleProductionRateChange = (newValue: number) => {
        console.log(newValue);
        changeFactoryProductiongRate(Number(id), newValue);
    };

    const handleFactorySwitchChange = (newValue: boolean) => {
        if (newValue) {
            startUpFactory(Number(id));
        }
        else {
            shutDownFactory(Number(id));
        }
    }

    // hvis vi har funnet info om factory, viser vi frem info om factory
    return (
        <div>
            <h1>{factory.name}</h1>

            <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}>
                <ItemWithLabel label = "Slå på/av fabrikk">
                    <FactorySwitch factoryState={factory.isRunning} onChange={handleFactorySwitchChange} />
                </ItemWithLabel>              
                <ItemWithLabel label = "Produksjonsrate">
                    <ProductionRate currentValue={factory.currentProductionCapacity} maxValue={factory.maxProductionCapacity} onConfirm={handleProductionRateChange} />
                </ItemWithLabel>
                <ItemWithLabel label = "Lagerbeholdning">
                    <StorageGauge factoryId={factory.id} />
                </ItemWithLabel>
            { roleId !== null && roleId >= 3 && ( 
                
                <ItemWithLabel label = "Latest production sell or store">
                    <ProductionStoreSellComp productionCount={132} onSell={console.log} onStore={console.log} />
                </ItemWithLabel>
                )}               
            </Stack>   
                <br />
                <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}> 
                    <ItemWithLabel label = "Produksjon Live">
                        <LiveProductionChart factoryId={factory.id} />
                    </ItemWithLabel>
                    <ItemWithLabel label = "Energy ">
                       <EnergySwitch />
                    </ItemWithLabel>
                </Stack>
                <br />
                <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}>
                     <ItemWithLabel label="Eksport produksjon (CSV)">
                        <ExportFactoryCsvButtonSingle factoryId={Number(id)} />
                    </ItemWithLabel>
                </Stack>
        </div>
    );
};

export default FactoryDetail;