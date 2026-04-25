import { Product, Customer } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'قهوة لاتيه',
    barcode: '1001',
    price: 4500,
    category: 'مشروبات ساخنة',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1536939459926-301728717817?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'كرواسون زبدة',
    barcode: '1002',
    price: 2500,
    category: 'معجنات',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'شاي أخضر بالنعناع',
    barcode: '1003',
    price: 1500,
    category: 'مشروبات ساخنة',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1523906630133-f75b5d134604?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'مافن التوت',
    barcode: '1004',
    price: 3000,
    category: 'معجنات',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caadaa?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'كابوتشينو',
    barcode: '1005',
    price: 4000,
    category: 'مشروبات ساخنة',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=200&h=200&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'كوكيز الشوكولاتة',
    barcode: '1006',
    price: 2000,
    category: 'حلويات',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=200&h=200&auto=format&fit=crop'
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', name: 'أحمد علي', phone: '07701234567', totalSpent: 25000 },
  { id: '2', name: 'سارة محمد', phone: '07801234567', totalSpent: 12000 },
];
