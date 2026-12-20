export type Category = 'Men' | 'Women' | 'Kids';
export type FitType = 'Fitted' | 'Regular' | 'Relaxed' | 'Oversized';
export type FabricType = 'Woven' | 'Knits';
export type NeckType =
  | 'Crew Neck'
  | 'V-Neck'
  | 'Boat Neck'
  | 'Scoop Neck'
  | 'Mandarin / Band Collar'
  | 'Chinese Collar';

export interface MeasurementField {
  key: string;
  label: string;
  defaultInches: number;
  min: number;
  max: number;
}

export interface GarmentStyle {
  id: string;
  category: Category;
  name: string;
  description: string;
  defaultFit: FitType;
  defaultFabric: FabricType;
  defaultNeck: NeckType;
  seamAllowanceIn: number;
  measurements: MeasurementField[];
}

export const FIT_EASE_INCHES: Record<FitType, number> = {
  Fitted: 1.5,
  Regular: 3.5,
  Relaxed: 6.0,
  Oversized: 9.0
};

export const GARMENT_STYLES: GarmentStyle[] = [
  {
    id: 'men-tshirt',
    category: 'Men',
    name: 'Classic T-Shirt',
    description: 'Everyday short-sleeve pullover tee block',
    defaultFit: 'Regular',
    defaultFabric: 'Knits',
    defaultNeck: 'Crew Neck',
    seamAllowanceIn: 0.375,
    measurements: [
      { key: 'chest', label: 'Chest', defaultInches: 40, min: 30, max: 60 },
      { key: 'shoulder', label: 'Shoulder Width', defaultInches: 18, min: 13, max: 26 },
      { key: 'length', label: 'Garment Length', defaultInches: 28, min: 20, max: 38 },
      { key: 'sleeveLength', label: 'Sleeve Length', defaultInches: 8.5, min: 5, max: 28 },
      { key: 'neck', label: 'Neck Circumference', defaultInches: 15.5, min: 12, max: 22 }
    ]
  },
  {
    id: 'men-kurta',
    category: 'Men',
    name: 'Straight Kurta / Shirt',
    description: 'Longline straight-cut bodice with optional stand collar',
    defaultFit: 'Relaxed',
    defaultFabric: 'Woven',
    defaultNeck: 'Mandarin / Band Collar',
    seamAllowanceIn: 0.5,
    measurements: [
      { key: 'chest', label: 'Chest', defaultInches: 40, min: 30, max: 60 },
      { key: 'shoulder', label: 'Shoulder Width', defaultInches: 18.5, min: 13, max: 26 },
      { key: 'length', label: 'Garment Length', defaultInches: 38, min: 26, max: 52 },
      { key: 'sleeveLength', label: 'Sleeve Length', defaultInches: 24, min: 16, max: 30 },
      { key: 'neck', label: 'Neck Circumference', defaultInches: 16, min: 12, max: 22 }
    ]
  },
  {
    id: 'women-top',
    category: 'Women',
    name: 'Basic Blouse / Top',
    description: 'Versatile bodice block adaptable for casual or formal wear',
    defaultFit: 'Regular',
    defaultFabric: 'Woven',
    defaultNeck: 'Boat Neck',
    seamAllowanceIn: 0.5,
    measurements: [
      { key: 'chest', label: 'Bust', defaultInches: 36, min: 28, max: 56 },
      { key: 'waist', label: 'Waist', defaultInches: 29, min: 22, max: 50 },
      { key: 'shoulder', label: 'Shoulder Width', defaultInches: 15, min: 12, max: 21 },
      { key: 'length', label: 'Garment Length', defaultInches: 24, min: 16, max: 34 },
      { key: 'neck', label: 'Neck Circumference', defaultInches: 14, min: 11, max: 19 }
    ]
  },
  {
    id: 'women-kurti',
    category: 'Women',
    name: 'A-Line Kurti / Dress',
    description: 'Flared hemline silhouette with customizable neckline',
    defaultFit: 'Relaxed',
    defaultFabric: 'Woven',
    defaultNeck: 'V-Neck',
    seamAllowanceIn: 0.5,
    measurements: [
      { key: 'chest', label: 'Bust', defaultInches: 36, min: 28, max: 56 },
      { key: 'waist', label: 'Waist', defaultInches: 30, min: 22, max: 50 },
      { key: 'hip', label: 'Hip', defaultInches: 39, min: 30, max: 60 },
      { key: 'shoulder', label: 'Shoulder Width', defaultInches: 15, min: 12, max: 21 },
      { key: 'length', label: 'Garment Length', defaultInches: 42, min: 28, max: 58 },
      { key: 'neck', label: 'Neck Circumference', defaultInches: 14, min: 11, max: 19 }
    ]
  },
  {
    id: 'kids-tee',
    category: 'Kids',
    name: 'Kids Everyday Tee',
    description: 'Comfortable pullover block sized for easy movement',
    defaultFit: 'Relaxed',
    defaultFabric: 'Knits',
    defaultNeck: 'Crew Neck',
    seamAllowanceIn: 0.375,
    measurements: [
      { key: 'chest', label: 'Chest', defaultInches: 26, min: 18, max: 36 },
      { key: 'shoulder', label: 'Shoulder Width', defaultInches: 12, min: 8, max: 16 },
      { key: 'length', label: 'Garment Length', defaultInches: 18, min: 12, max: 26 },
      { key: 'neck', label: 'Neck Circumference', defaultInches: 12, min: 9, max: 15 }
    ]
  }
];
