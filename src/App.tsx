/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AppSection, Product, CartItem, Sale, Customer, Supplier, Expense } from './types';
import { MOCK_PRODUCTS, MOCK_CUSTOMERS } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';
import SalesHistory from './components/SalesHistory';
import Customers from './components/Customers';
import Suppliers from './components/Suppliers';
import Expenses from './components/Expenses';
import Reports from './components/Reports';
import Settings from './components/Settings';
import { ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  
  // Local Database simulation using localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('clay_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });
  
  const [cart, setCart] = useState<CartItem[]>([]);
  
  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem('clay_sales');
    return saved ? JSON.parse(saved) : [];
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('clay_customers');
    return saved ? JSON.parse(saved) : MOCK_CUSTOMERS;
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const saved = localStorage.getItem('clay_suppliers');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'علي البغدادي', company: 'شركة نبع الحياة', phone: '07701234567', category: 'مشروبات', address: 'بغداد، المنصور' }
    ];
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('clay_expenses');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'إيجار المحل', amount: 500000, date: Date.now(), category: 'إيجارات' },
      { id: '2', title: 'فاتورة الكهرباء', amount: 75000, date: Date.now(), category: 'خدمات' }
    ];
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('clay_products', JSON.stringify(products));
    localStorage.setItem('clay_sales', JSON.stringify(sales));
    localStorage.setItem('clay_customers', JSON.stringify(customers));
    localStorage.setItem('clay_suppliers', JSON.stringify(suppliers));
    localStorage.setItem('clay_expenses', JSON.stringify(expenses));
  }, [products, sales, customers, suppliers, expenses]);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      
      const newQty = item.quantity + delta;
      if (newQty <= 0) return prev.filter(i => i.id !== id);
      
      const product = products.find(p => p.id === id);
      if (product && newQty > product.stock) return prev;
      
      return prev.map(i => i.id === id ? { ...i, quantity: newQty } : i);
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const checkout = (paymentMethod: Sale['paymentMethod']) => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cart],
      total,
      paymentMethod,
      timestamp: Date.now(),
    };

    // Update stock
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(item => item.id === p.id);
      if (cartItem) {
        return { ...p, stock: p.stock - cartItem.quantity };
      }
      return p;
    }));

    setSales(prev => [newSale, ...prev]);
    setCart([]);
    
    // Print receipt
    printReceipt(newSale);
    
    setActiveSection('sales');
  };

  const printReceipt = (sale: Sale) => {
    const savedSettings = localStorage.getItem('clay_settings');
    const storeInfo = savedSettings ? JSON.parse(savedSettings) : {
      name: 'كلاي ستور',
      address: 'بغداد - شارع المتنبي',
      phone: '0770XXXXXXX'
    };

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const itemsHtml = sale.items.map(item => `
      <tr>
        <td style="text-align: right;">
          ${item.name}
          ${item.size ? `<div style="font-size: 9px; color: #666; font-weight: normal;">القياس: ${item.size}</div>` : ''}
        </td>
        <td style="text-align: center;">${item.quantity}</td>
        <td style="text-align: left;">${(item.price * item.quantity).toLocaleString()}</td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <html dir="rtl">
        <head>
          <title>وصل - ${sale.id}</title>
          <style>
            body { font-family: 'Arial', sans-serif; padding: 20px; width: 80mm; margin: 0 auto; color: #000; }
            .header { text-align: center; border-bottom: 2px dashed #000; padding-bottom: 10px; margin-bottom: 15px; }
            .store-name { font-size: 24px; font-weight: 800; margin-bottom: 5px; }
            .details { font-size: 11px; margin-bottom: 5px; font-weight: bold; }
            table { width: 100%; border-collapse: collapse; margin: 15px 0; }
            th { border-bottom: 1px solid #000; text-align: right; font-size: 12px; padding: 5px 0; }
            td { padding: 8px 0; font-size: 12px; border-bottom: 1px dotted #eee; }
            .total-section { border-top: 2px solid #000; margin-top: 10px; padding-top: 10px; }
            .total-row { display: flex; justify-content: space-between; font-weight: 900; font-size: 16px; margin-bottom: 5px; }
            .footer { text-align: center; margin-top: 30px; font-size: 10px; border-top: 1px dashed #ccc; padding-top: 15px; font-weight: bold; }
            .barcode { margin-top: 20px; font-family: 'IDAutomationHC39M', 'Libre Barcode 39', sans-serif; font-size: 30px; }
            @media print {
              @page { margin: 0; }
              body { margin: 0.5cm; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="store-name">${storeInfo.name}</div>
            <div class="details">${storeInfo.address}</div>
            <div class="details">هاتف: ${storeInfo.phone}</div>
          </div>
          <div class="details" style="display:flex; justify-content: space-between;">
             <span>رقم الوصل: #${sale.id}</span>
          </div>
          <div class="details">
            التاريخ: ${new Date(sale.timestamp).toLocaleString('ar-IQ')}
          </div>
          <table>
            <thead>
              <tr>
                <th style="text-align: right;">المادة</th>
                <th style="text-align: center;">الكمية</th>
                <th style="text-align: left;">المجموع</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div class="total-section">
            <div class="total-row">
              <span>المجموع:</span>
              <span>${sale.total.toLocaleString()} د.ع</span>
            </div>
          </div>
          <div class="footer">
            شكراً لتسوقكم معنا!<br>
            نسعى دائماً لتقديم الأفضل لكم
          </div>
          <script>
            window.onload = () => {
              window.print();
              setTimeout(() => window.close(), 500);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const editProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
  };

  const deleteSupplier = (id: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <Dashboard sales={sales} />;
      case 'pos': return (
        <POS 
          products={products} 
          cart={cart} 
          addToCart={addToCart} 
          updateQuantity={updateQuantity} 
          removeFromCart={removeFromCart}
          checkout={checkout}
        />
      );
      case 'inventory': return (
        <Inventory 
          products={products} 
          setProducts={setProducts}
          deleteProduct={deleteProduct}
          editProduct={editProduct}
          addProduct={addProduct}
        />
      );
      case 'sales': return <SalesHistory sales={sales} />;
      case 'customers': return <Customers customers={customers} setCustomers={setCustomers} deleteCustomer={deleteCustomer} />;
      case 'suppliers': return <Suppliers suppliers={suppliers} setSuppliers={setSuppliers} deleteSupplier={deleteSupplier} />;
      case 'expenses': return <Expenses expenses={expenses} setExpenses={setExpenses} deleteExpense={deleteExpense} />;
      case 'reports': return <Reports sales={sales} expenses={expenses} />;
      case 'settings': return <Settings />;
      default: return null;
    }
  };

  return (
    <div className="flex bg-clay-bg min-h-screen text-gray-800 font-sans p-4 gap-4 overflow-hidden" dir="rtl">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="flex-1 relative overflow-hidden bg-transparent rounded-[3rem] flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>

        {cart.length > 0 && activeSection !== 'pos' && (
          <motion.button
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveSection('pos')}
            className="fixed bottom-12 left-12 clay-button-primary p-6 flex items-center gap-4 z-50 shadow-2xl"
          >
            <div className="relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 bg-clay-secondary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            </div>
            <span className="font-bold text-sm">متابعة الطلب</span>
          </motion.button>
        )}
      </main>
    </div>
  );
}
