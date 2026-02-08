
import React from 'react';
import { Plane, Truck, Zap, Package, Cloud, Activity } from 'lucide-react';
import { Category } from './types';

export const EMISSION_FACTORS = {
  [Category.Logistics]: 2.5,
  [Category.Travel]: 1.2,
  [Category.Energy]: 0.8,
  [Category.Supplies]: 0.5,
  [Category.CloudComputing]: 0.05,
  [Category.General]: 0.1,
};

export const CATEGORY_ICONS = {
  [Category.Logistics]: <Truck className="w-4 h-4" />,
  [Category.Travel]: <Plane className="w-4 h-4" />,
  [Category.Energy]: <Zap className="w-4 h-4" />,
  [Category.Supplies]: <Package className="w-4 h-4" />,
  [Category.CloudComputing]: <Cloud className="w-4 h-4" />,
  [Category.General]: <Activity className="w-4 h-4" />,
};

export const SAMPLE_DATA = `2024-11-01, AWS Cloud Services Bill, $450.00
2024-11-05, DHL Express Shipping - Berlin to Paris, $120.00
2024-11-08, Delta Airlines Flight NYC to LDN, $850.00
2024-11-12, Consolidated Edison Electricity, $320.00
2024-11-15, Office Furniture & Stationery, $2100.00
2024-11-20, Regional Fuel Supply for Delivery Van, $45.00`;
