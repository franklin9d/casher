export interface Product {
  id: string;
  name: string;
  barcode: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  size?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Sale {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'cash' | 'card' | 'transfer';
  timestamp: number;
  customerId?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalSpent: number;
}

export interface Supplier {
  id: string;
  name: string;
  company: string;
  contactPerson: string;
  phone: string;
  category: string;
  address: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: number;
}

export type AppSection = 
  | 'dashboard' 
  | 'pos' 
  | 'inventory' 
  | 'sales' 
  | 'customers' 
  | 'suppliers' 
  | 'expenses'
  | 'reports'
  | 'settings';
