export type ProductCategory =
  | 'gnss-rtk'
  | 'total-stations'
  | 'levels'
  | 'controllers'
  | 'marine'
  | 'drones'
  | 'lidar'
  | 'monitoring'
  | 'software';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDownload {
  type: 'brochure' | 'manual' | 'datasheet';
  name: string;
  url: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  keySpecs: ProductSpec[];
  highlights: string[];
  images: string[];
  downloads: ProductDownload[];
  relatedProducts: string[];
  featured: boolean;
}

export const categoryLabels: Record<ProductCategory, { sr: string; en: string }> = {
  'gnss-rtk': { sr: 'GNSS/RTK prijemnici', en: 'GNSS/RTK Receivers' },
  'total-stations': { sr: 'Totalne stanice', en: 'Total Stations' },
  levels: { sr: 'Nivelmani', en: 'Digital Levels' },
  controllers: { sr: 'Kontroleri', en: 'Controllers' },
  marine: { sr: 'Marin oprema', en: 'Marine Equipment' },
  drones: { sr: 'Dronovi', en: 'Drones & UAV' },
  lidar: { sr: 'LiDAR skeneri', en: 'LiDAR Scanners' },
  monitoring: { sr: 'Monitoring sistemi', en: 'Monitoring Systems' },
  software: { sr: 'GIS softver', en: 'GIS Software' },
};
