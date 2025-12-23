/**
 * @author Kaisa Lien og Abdallah Amidu
 * ProductList
 * 
 * Viser en oversikt over produkter med tre tilhørende diagrammer:
 * -Produksjonskostand per produkt
 * -Materialbruk per produkt
 * -Salgspris per produkt
 * 
 * Henter produktdata fra API
 */


import { useEffect, useState } from "react";
import { getProducts } from "../services/ProductService";
import { Product } from "../models/Product";
import ChartPicker from "../components/ChartPicker";
import './ProductList.css';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Henter produkter
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError("Kunne ikke hente produktdata.");
      }
    };

    fetchProducts();
  }, []);


// Forbereder data til de tre diagrammene
  const unitProductionCostData = products.map((product) => ({
    x: product.name,
    y: product.unitProductionCostKwh,
    summary: `Pris: ${product.sellPrice} NOK`
  }));

  const materialUsageData = products.map((product) => ({
    x: product.name,
    y: product.requiredMaterialPerUnitInKg,
    summary: `Pris: ${product.sellPrice} NOK`
  }));
  
  const priceData = products.map((product) => ({
    x: product.name,
    y: product.sellPrice,
    summary: `Pris: ${product.sellPrice} NOK`
  }));

  return (
    <div className="dashboard-content">
      <h2 className="text-xl font-bold mb-4 text-center">Produkter</h2>
      {error && <p className="text-red-500">{error}</p>}

      {products.length > 0 && (
        <>
    <div className="dashboard-charts-row">
    <div className="chart-wrapper">
      <ChartPicker
        data={unitProductionCostData}
        title="Produksjonskostnad per produkt"
        xAxisLabel="Produkt"
        yAxisLabel="Kostnad (kWh)"
        lineColor="#1976d2"
      /></div>
    <div className="chart-wrapper">
        <ChartPicker
        data={materialUsageData}
        title="Materialbruk per produkt"
        xAxisLabel="Produkt"
        yAxisLabel="Kg"
        lineColor="#ff7300"
      /></div>
<div className="chart-wrapper">
        <ChartPicker
        data={priceData}
        title="Salgspris per produkt"
        xAxisLabel="Produkt"
        yAxisLabel="Pris (NOK)"
        lineColor="#8e44ad"
      /></div>
      </div>
    </>
    )}

      <table className="product-table">
      <thead>
        <tr>
        <th>Navn</th> 
        <th>Produksjonskostnad</th> 
        <th>Materialbruk</th> 
        <th>Enhet</th> 
        <th>Salgspris (NOK)</th> 
        </tr>
      </thead>
      <tbody>
      {products.map((product) => (
        <tr key={product.productId}>
          <td> {product.name}</td>
          <td>{product.unitProductionCostKwh}</td>
          <td> {product.requiredMaterialPerUnitInKg}</td>
          <td> {product.unit}</td>
          <td> {product.sellPrice}</td>
          </tr>
        ))}
        </tbody>
      </table>

    </div>
  );
}