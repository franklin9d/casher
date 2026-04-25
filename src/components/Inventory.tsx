import { Search, Plus, Edit3, Trash2, ArrowUpDown, X, Image as ImageIcon, Scan } from 'lucide-react';
import { Product } from '../types';
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface InventoryProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  deleteProduct: (id: string) => void;
  editProduct: (product: Product) => void;
  addProduct: (product: Product) => void;
}

export default function Inventory({ products, deleteProduct, editProduct, addProduct }: InventoryProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    barcode: '',
    price: '',
    category: '',
    stock: '',
    image: '',
    size: ''
  });

  const nameInputRef = useRef<HTMLInputElement>(null);

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.barcode?.includes(search)
  );

  React.useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        barcode: product.barcode || '',
        price: product.price.toString(),
        category: product.category,
        stock: product.stock.toString(),
        image: product.image,
        size: product.size || ''
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        barcode: '',
        price: '',
        category: '',
        stock: '',
        image: '',
        size: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData: Product = {
      id: editingProduct?.id || Math.random().toString(36).substr(2, 9),
      name: formData.name,
      barcode: formData.barcode,
      price: parseFloat(formData.price),
      category: formData.category,
      stock: parseInt(formData.stock),
      image: formData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      size: formData.size
    };

    if (editingProduct) {
      editProduct(productData);
    } else {
      addProduct(productData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex-1 p-4 md:p-8 overflow-y-auto" dir="rtl">
      <header className="mb-8 md:mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6">
        <div className="text-right">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">إدارة المخزون</h2>
          <p className="text-sm text-gray-500 font-medium mt-1">عرض وتحديث قائمة المنتجات والأسعار.</p>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
           <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="بحث بالاسم أو الباركود..."
              className="clay-input pr-12 w-full text-right text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => handleOpenModal()}
              className="clay-button-secondary px-4 py-2.5 flex items-center gap-2 font-bold whitespace-nowrap bg-white text-clay-accent text-sm"
              title="إضافة سريع عبر المسح"
            >
              <Scan size={18} />
              <span className="hidden sm:inline">إضافة سريع</span>
            </button>
            <button 
              onClick={() => handleOpenModal()}
              className="clay-button-primary px-4 py-2.5 flex items-center gap-2 font-bold whitespace-nowrap text-sm"
            >
              <Plus size={18} />
              <span>إضافة منتج</span>
            </button>
          </div>
        </div>
      </header>

      <div className="clay-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">المنتج</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">الباركود</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">القياس</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">الفئة</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">السعر</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest flex items-center gap-2 justify-end">
                  المخزون <ArrowUpDown size={14} />
                </th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">الحالة</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-left">أدوات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4 justify-start">
                      <img src={p.image} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt="" />
                      <span className="font-bold text-gray-900">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-mono text-xs text-gray-400">{p.barcode}</td>
                  <td className="px-8 py-6 text-gray-600 font-medium">{p.size || '-'}</td>
                  <td className="px-8 py-6">
                    <span className="bg-clay-primary/10 text-clay-accent px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wide">
                      {p.category}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-bold text-gray-900">{p.price.toLocaleString()} د.ع</td>
                  <td className="px-8 py-6 font-black text-gray-900 text-right">{p.stock}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 justify-start">
                      <div className={`w-2 h-2 rounded-full ${p.stock > 10 ? 'bg-clay-success' : 'bg-clay-danger shadow-[0_0_8px_rgba(251,133,0,0.4)] animate-pulse'}`} />
                      <span className={`text-[10px] font-black ${p.stock > 10 ? 'text-clay-success' : 'text-clay-danger uppercase'}`}>
                        {p.stock > 10 ? 'متوفر' : 'مخزون منخفض'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-left">
                    <div className="flex justify-start gap-2">
                      <button 
                        onClick={() => handleOpenModal(p)}
                        className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-clay-accent transition-all border border-gray-100"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteProduct(p.id)}
                        className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-clay-danger transition-all border border-gray-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-400 font-bold">
             لم يتم العثور على منتجات تطابق بحثك.
          </div>
        )}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="clay-card p-8 w-full max-w-lg relative bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 left-6 text-gray-400 hover:text-clay-danger transition-colors z-10"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-right">
                {editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex justify-center mb-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-24 h-24 rounded-2xl clay-card flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors overflow-hidden border border-dashed border-gray-200"
                  >
                    {formData.image ? (
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <ImageIcon size={32} className="text-gray-300 mb-2" />
                        <span className="text-[10px] font-black text-gray-400">تحميل صورة</span>
                      </>
                    )}
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                  />
                </div>

                 <div className="space-y-4">
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الباركود (امسح الآن)</label>
                      <input
                        type="text"
                        required
                        autoFocus
                        className="clay-input w-full mt-1 text-right font-mono"
                        value={formData.barcode}
                        onChange={e => setFormData(prev => ({ ...prev, barcode: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            nameInputRef.current?.focus();
                          }
                        }}
                        placeholder="امسح الباركود بالجهاز..."
                      />
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">اسم المنتج</label>
                      <input
                        type="text"
                        ref={nameInputRef}
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.name}
                        onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      />
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">القياسات / الموديل</label>
                      <input
                        type="text"
                        className="clay-input w-full mt-1 text-right"
                        value={formData.size}
                        onChange={e => setFormData(prev => ({ ...prev, size: e.target.value }))}
                        placeholder="مثال: XL, 42, 100سم..."
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="text-right">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">السعر (د.ع)</label>
                        <input
                          type="number"
                          required
                          className="clay-input w-full mt-1 text-right"
                          value={formData.price}
                          onChange={e => setFormData(prev => ({ ...prev, price: e.target.value }))}
                        />
                      </div>
                      <div className="text-right">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الكمية</label>
                        <input
                          type="number"
                          required
                          className="clay-input w-full mt-1 text-right"
                          value={formData.stock}
                          onChange={e => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                        />
                      </div>
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الفئة</label>
                      <input
                        type="text"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.category}
                        onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      />
                   </div>
                </div>

                <button type="submit" className="clay-button-primary w-full py-4 font-black shadow-xl mt-8">
                  {editingProduct ? 'حفظ التغييرات' : 'إضافة المنتج'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
