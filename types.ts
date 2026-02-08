
export enum Category {
  Travel = 'Travel',
  Logistics = 'Logistics',
  Energy = 'Energy',
  CloudComputing = 'Cloud Computing',
  Supplies = 'Supplies',
  General = 'General'
}

export interface Transaction {
  date: string;
  description: string;
  category: Category;
  amount: number;
  co2e: number;
}

export interface AuditResult {
  summary: string;
  transactions: Transaction[];
  recommendations: string[];
  markdownReport: string;
  totalAmount: number;
  totalCo2e: number;
}

export interface EmissionFactor {
  category: string;
  factor: number;
  icon: string;
}
