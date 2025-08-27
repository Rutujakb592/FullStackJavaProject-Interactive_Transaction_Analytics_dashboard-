export interface Transaction {
    id?: number;
    item: string;
    category: string;
    amount: number;
    timestamp?: string;
  }