export interface Product {
  productId: number;
  name: string;
  unitProductionCostKwh: number;
  requiredMaterialPerUnitInKg: number;
  unit: string;
  sellPrice: number;
}