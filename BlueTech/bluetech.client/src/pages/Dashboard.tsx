/**
 * @author Marte-Marie Rønningen
 * Dashboard
 * 
 * Komponent for å vise Dashboard som en oversikt over fabrikker og powerplants
 * 
 * @param {DashboardProps} props
 * 
 */
import ItemWithLabel from "../components/ItemComponent";
import { Stack } from "@mui/material";
import BarKomponent from "../components/BarChartComp2";
import DifferComp from "../components/DifferComp";
import ColumnComp from "../components/ColumnComp";
import FactoryOverview from "../components/FactoryOverviewComp";
import { useState, useEffect } from "react";
import  StackedBarChart from "../components/StackedBarComp";
import { FactoryLevel } from "../components/StackedBarComp";
import { getFactoryNavigationList } from "../services/factoryApi";
import EnergyProductionLineChart from "../components/ProductionLineChart/EnergyProductionLineChart";
import Gauge from "../components/GaugeComp";
import { chartColors } from "../Theme";
import ProductProductionLineChart from "../components/ProductionLineChart/ProductProductionLineChart";

const Dashboard = () => {

const productionRate = 1000;
const productionLast = 500;

const [productions, setProductions] = useState<any[]>([]);
const [factories, setFactories] = useState<any[]>([]);

useEffect(() => {
    const fetchFactories = async () => {
      try {
        const response = await getFactoryNavigationList();
        setFactories(response);
        console.log("factories", factories);
      } catch (error) {
        console.error('Error fetching factories:', error);
      }
    };
    fetchFactories();
  }, []);

  useEffect(() => {
    console.log("factories", factories);
  }, [factories]);


  const dummyData: FactoryLevel[] = [
    {
      name: "A",
      levels: [10, 20, 30],
    },
    {
      name: "B",
      levels: [15, 25, 35],
    },
    {
      name: "C",
      levels: [20, 30, 40],
    },
  ] as FactoryLevel[];

  const factoryData = [
    {stock: 100, capacity: 150},
    {stock: 99, capacity: 100},
    {stock: 30, capacity: 120}
  ];

const maxCapacity = 100;
const data = [{ factory: "A", stock: 100, capacity: 150 }, { factory: "B", stock: 99, capacity: 100 }, { factory: "C", stock: 30, capacity: 120 }];

    return (
        <div>
          <h1>Dashboard</h1>
            <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}>            
              <ItemWithLabel label = "Factory overview" >
                <div> 
                <FactoryOverview />
                </div>
              </ItemWithLabel>
              <ItemWithLabel label = "Total produksjon" >
                <div>
                  <Gauge label = "Total production" total = {productionRate} current = {productionLast} />
                </div>
              </ItemWithLabel>
              <ItemWithLabel label = "Revenue vs. cost" >
                <div> 
                    <DifferComp revenue = {productionRate} cost = {productionLast} />
                </div>
              </ItemWithLabel>
              <ItemWithLabel label = "Lager" >
                <div> 
                  <ColumnComp data={factories.map((factory, index) => ({ factory: factory.name.replace("BlueTech ", "").replace("Factory", ""), stock: factoryData[index].stock, capacity: factoryData[index].capacity }))} maxCapacity={maxCapacity} />
                </div>
              </ItemWithLabel>
            </Stack>
            <br></br>
            <Stack
                spacing={2}
                direction={{ xs: 'column', lg: 'row'}}
                useFlexGap
            >
                <ItemWithLabel label = "Energi produsert">
                    <div>
                        <EnergyProductionLineChart />
                    </div>
                </ItemWithLabel>
                <ItemWithLabel label = "Produksjon i gang">
                    <div>
                      <ProductProductionLineChart/>
                      </div>
                </ItemWithLabel>
                </Stack>
                <br></br>
                <Stack spacing={2} direction={{ xs: 'column', lg: 'row'}}>
                <ItemWithLabel label = "Fortjeneste">
                    <BarKomponent
                        xAxisData = {factories.map((factory) => factory.name.replace("BlueTech ", "").replace("Factory", ""))}
                            seriesData={[
                                { data: [4, 3, 5], color: chartColors.primary },
                                { data: [1, 6, 3], color: chartColors.quinary },
                                { data: [2, 5, 6], color: chartColors.septenary},
                            ]}
                    />
                </ItemWithLabel>                
                <ItemWithLabel label = "Produksjonsliste">
                    <StackedBarChart data ={dummyData} height={300}/>
                </ItemWithLabel>
            </Stack>
        </div>
    )
}

export default Dashboard;