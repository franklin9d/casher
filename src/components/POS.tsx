import { Search, Plus, Minus, Trash2, ShoppingCart, CreditCard, Banknote, Scan } from 'lucide-react';
import React, { useState, useMemo } from 'react';
import { Product, CartItem } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import BarcodeScanner from './BarcodeScanner';

interface POSProps {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  checkout: (paymentMethod: 'cash' | 'card' | 'transfer') => void;
}

export default function POS({ products, cart, addToCart, updateQuantity, removeFromCart, checkout }: POSProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const categories = ['الكل', ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.barcode?.includes(search);
      const matchesCategory = activeCategory === 'الكل' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategory]);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal; // Assuming no tax for simplicity or can add back if needed

  const handleBarcodeScan = (barcode: string) => {
    const product = products.find(p => p.barcode === barcode);
    if (product) {
      if (product.stock > 0) {
        addToCart(product);
        setSearch(''); // Clear search if used via keyboard scanner
      } else {
        alert('المنتج غير متوفر في المخزون: ' + product.name);
      }
    } else {
      // If no exact barcode match, maybe it was a partial or search
      alert('المنتج غير موجود: ' + barcode);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      // Check if search input is exactly a barcode
      const exactMatch = products.find(p => p.barcode === search);
      if (exactMatch) {
        handleBarcodeScan(search);
        e.preventDefault();
      }
    }
  };

  React.useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // If we are not in an input, and the key is a character, focus search
      if (
        document.activeElement?.tagName !== 'INPUT' && 
        document.activeElement?.tagName !== 'TEXTAREA' &&
        /^[a-zA-Z0-9]$/.test(e.key)
      ) {
        const searchInput = document.querySelector('input[placeholder*="الباركود"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div className="flex-1 flex gap-4 p-4 h-[calc(100vh-2rem)] overflow-x-auto" dir="rtl">
      {/* Products Section */}
      <div className="flex-[2] flex flex-col gap-4 h-full min-w-[500px]">
        <header className="flex items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ابحث بالاسم أو الباركود..."
              className="clay-input pr-16 w-full text-right"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              autoFocus
            />
          </div>
          <button 
            onClick={() => setIsScannerOpen(true)}
            className="clay-button-secondary p-3 flex items-center gap-2 bg-white text-clay-accent"
            title="مسح باركود بالكاميرا"
          >
            <Scan size={20} />
          </button>
          <div className="flex gap-2 scrollbar-hide overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "clay-button-secondary px-4 py-2 whitespace-nowrap font-bold text-sm",
                  activeCategory === cat ? "bg-clay-accent text-white" : "bg-white text-gray-500"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

      <div className="flex-1 overflow-y-auto pl-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 auto-rows-max">
          {filteredProducts.map(product => {
            const inCart = cart.find(item => item.id === product.id);
            return (
              <motion.div
                layout
                key={product.id}
                onClick={() => addToCart(product)}
                className="clay-card p-4 group cursor-pointer active:scale-95 transition-transform"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 text-right">
                    <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-clay-accent shadow-sm">
                      المخزون: {product.stock}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start text-right mb-1">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 group-hover:text-clay-accent transition-colors truncate">{product.name}</h4>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{product.category}</p>
                      {product.size && (
                        <span className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-bold">
                          {product.size}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-lg font-black text-clay-secondary mr-2 whitespace-nowrap">{product.price.toLocaleString()} د.ع</span>
                </div>
                {inCart && (
                  <div className="mt-4 flex items-center justify-between bg-clay-primary/10 p-2 rounded-2xl">
                     <span className="text-xs font-bold text-clay-accent mr-2">{inCart.quantity} في السلة</span>
                     <div className="flex gap-1">
                        <button 
                          onClick={(e) => { e.stopPropagation(); updateQuantity(product.id, -1); }}
                          className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-clay-accent shadow-sm"
                        >
                          <Minus size={14} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); updateQuantity(product.id, 1); }}
                          className="w-8 h-8 rounded-lg bg-clay-accent flex items-center justify-center text-white shadow-sm"
                        >
                          <Plus size={14} />
                        </button>
                     </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cart Section */}
      <div className="flex-1 flex flex-col gap-4 h-full min-w-[320px]">
        <div className="clay-card flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center gap-3 justify-start">
             <div className="p-2 bg-clay-primary rounded-xl text-white shadow-lg">
                <ShoppingCart size={16} />
             </div>
             <h3 className="text-base font-bold">الطلب الحالي</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4 opacity-50">
                <div className="w-16 h-16 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center">
                  <ShoppingCart size={28} />
                </div>
                <p className="font-bold text-sm">السلة فارغة</p>
              </div>
            ) : (
              <AnimatePresence>
                {cart.map(item => (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, x: -50 }}
                    key={item.id}
                    className="flex items-center gap-3 group p-2 hover:bg-gray-50 rounded-2xl transition-colors text-right relative overflow-hidden"
                  >
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover shadow-sm flex-shrink-0" />
                    
                    <div className="flex-1 min-w-0 px-2 text-right">
                      <h4 className="font-bold text-[13px] text-gray-900 leading-tight truncate">{item.name}</h4>
                      <div className="flex flex-col gap-0.5 mt-0.5">
                        <span className="text-[10px] text-gray-400 font-bold">{item.price.toLocaleString()} د.ع</span>
                        {item.size && (
                          <span className="text-[9px] text-clay-accent font-black tracking-tight">
                            القياس: {item.size}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                       <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:text-clay-accent transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-5 text-center font-bold text-xs">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:text-clay-accent transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:text-clay-danger bg-white shadow-sm transition-all flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          <div className="p-6 bg-gray-50 rounded-b-[2rem] space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-black text-gray-500">
                <span>المجموع الفرعي</span>
                <span>{subtotal.toLocaleString()} د.ع</span>
              </div>
              <div className="flex justify-between text-xl font-black text-gray-900 pt-2 border-t border-gray-200">
                <span>الإجمالي</span>
                <span>{total.toLocaleString()} د.ع</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => checkout('cash')}
                disabled={cart.length === 0}
                className="clay-button-secondary py-3 flex flex-col items-center gap-1 text-gray-700 disabled:opacity-50"
              >
                <Banknote size={18} className="text-clay-success" />
                <span className="text-[9px] font-black uppercase tracking-widest">نقدي</span>
              </button>
              <button 
                onClick={() => checkout('card')}
                disabled={cart.length === 0}
                className="clay-button-secondary py-3 flex flex-col items-center gap-1 text-gray-700 disabled:opacity-50"
              >
                <CreditCard size={18} className="text-clay-accent" />
                <span className="text-[9px] font-black uppercase tracking-widest">بطاقة</span>
              </button>
               <button 
                onClick={() => checkout('transfer')}
                disabled={cart.length === 0}
                className="clay-button-secondary py-3 flex flex-col items-center gap-1 text-gray-700 disabled:opacity-50"
              >
                <ShoppingCart size={18} className="text-clay-secondary" />
                <span className="text-[9px] font-black uppercase tracking-widest">أخرى</span>
              </button>
            </div>

            <button 
              disabled={cart.length === 0}
              onClick={() => checkout('cash')}
              className="clay-button clay-button-primary w-full py-4 font-black text-base shadow-xl shadow-clay-primary/20 disabled:grayscale disabled:opacity-50"
            >
              تأكيد الدفع وطباعة الوصل
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isScannerOpen && (
          <BarcodeScanner 
            onScan={handleBarcodeScan}
            onClose={() => setIsScannerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
