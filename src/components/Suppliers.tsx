import { Search, Plus, Truck, Phone, Package, X, Trash2, Edit3 } from 'lucide-react';
import { Supplier } from '../types';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SuppliersProps {
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  deleteSupplier: (id: string) => void;
}

export default function Suppliers({ suppliers, setSuppliers, deleteSupplier }: SuppliersProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    category: '',
    address: ''
  });

  const filtered = suppliers.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.company.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = (supplier?: Supplier) => {
    if (supplier) {
      setEditingSupplier(supplier);
      setFormData({
        name: supplier.contactPerson || supplier.name,
        company: supplier.company,
        phone: supplier.phone,
        category: supplier.category,
        address: supplier.address || ''
      });
    } else {
      setEditingSupplier(null);
      setFormData({
        name: '',
        company: '',
        phone: '',
        category: '',
        address: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const supplierData: Supplier = {
      id: editingSupplier?.id || Math.random().toString(36).substr(2, 9),
      name: formData.company, // Using company name as main name
      company: formData.company,
      contactPerson: formData.name,
      phone: formData.phone,
      category: formData.category,
      address: formData.address
    };

    if (editingSupplier) {
      setSuppliers(prev => prev.map(s => s.id === editingSupplier.id ? supplierData : s));
    } else {
      setSuppliers(prev => [...prev, supplierData]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide" dir="rtl">
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="text-right">
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">الموردين</h2>
          <p className="text-gray-500 font-medium mt-1">إدارة قائمة الموردين والطلبيات الواردة.</p>
        </div>
        <div className="flex gap-4">
           <div className="relative">
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="بحث عن مورد أو شركة..."
              className="clay-input pr-16 w-64 md:w-80 text-right"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="clay-button-primary px-8 py-3 flex items-center gap-2 font-bold whitespace-nowrap"
          >
            <Plus size={20} />
            <span>إضافة مورد</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filtered.map(supplier => (
          <div key={supplier.id} className="clay-card p-8 group hover:scale-[1.02] transition-transform">
            <div className="flex justify-between items-start mb-6">
               <div className="w-16 h-16 rounded-2xl bg-clay-secondary/10 flex items-center justify-center text-clay-secondary shadow-inner">
                  <Truck size={32} />
               </div>
               <div className="flex gap-2">
                  <button 
                    onClick={() => handleOpenModal(supplier)}
                    className="text-gray-300 hover:text-clay-accent transition-colors"
                  >
                    <Edit3 size={18} />
                  </button>
                  <button 
                    onClick={() => deleteSupplier(supplier.id)}
                    className="text-gray-300 hover:text-clay-danger transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
               </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-1">{supplier.company}</h3>
            <p className="text-gray-400 font-bold text-sm mb-6">{supplier.name}</p>
            
            <div className="space-y-3 mb-8 text-right">
              <div className="flex items-center gap-3 text-gray-500 text-sm font-medium">
                <Phone size={14} className="text-clay-secondary" />
                <span>{supplier.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-500 text-sm font-medium">
                <Package size={14} className="text-clay-secondary" />
                <span>{supplier.category}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-right">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">المستحقات</p>
                <p className="text-lg font-black text-clay-danger">0 د.ع</p>
              </div>
               <button className="clay-button-secondary px-4 py-2 text-[10px] font-black uppercase tracking-widest">
                  عرض السجل
               </button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="clay-card p-8 w-full max-w-lg relative bg-white"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 left-6 text-gray-400 hover:text-clay-danger transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-right">
                {editingSupplier ? 'تعديل بيانات المورد' : 'إضافة مورد جديد'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">اسم الشركة / المتجر</label>
                      <input
                        type="text"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.company}
                        onChange={e => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      />
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">اسم المندوب</label>
                      <input
                        type="text"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.name}
                        onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      />
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">رقم الهاتف</label>
                      <input
                        type="tel"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.phone}
                        onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">نوع المواد</label>
                      <input
                        type="text"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.category}
                        onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      />
                   </div>
                </div>

                <button type="submit" className="clay-button-primary w-full py-4 font-black shadow-xl mt-8 bg-clay-secondary">
                  {editingSupplier ? 'حفظ التغييرات' : 'إضافة المورد'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="py-20 text-center text-gray-400 font-bold">
           لم يتم العثور على موردين.
        </div>
      )}
    </div>
  );
}
