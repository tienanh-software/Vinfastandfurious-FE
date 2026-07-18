 
export interface CarColor {
  colorCode: string;
  colorName: string;
  colorHex: string;
  priceModifier: number;
  imageUrl: string;
}

export interface CarProduct {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  description: string;
  heroImageUrl: string;
  availableStockCount: number;
  availableColors: CarColor[];
  highlightSpecs: string[];
}