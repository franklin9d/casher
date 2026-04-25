import { Search, Plus, Receipt, Calendar, ArrowUpCircle, X, Trash2, Edit3 } from 'lucide-react';
import { Expense } from '../types';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ExpensesProps {
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  deleteExpense: (id: string) => void;
}

export default function Expenses({ expenses, setExpenses, deleteExpense }: ExpensesProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const filtered = expenses.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) || 
    e.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const handleOpenModal = (expense?: Expense) => {
    if (expense) {
      setEditingExpense(expense);
      setFormData({
        title: expense.title,
        amount: expense.amount.toString(),
        category: expense.category,
        date: new Date(expense.date).toISOString().split('T')[0]
      });
    } else {
      setEditingExpense(null);
      setFormData({
        title: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      title: formData.title,
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: new Date(formData.date).getTime()
    };

    if (editingExpense) {
      setExpenses(prev => prev.map(ex => ex.id === editingExpense.id ? { ...ex, ...data } : ex));
    } else {
      const newExpense: Expense = {
        id: Math.random().toString(36).substr(2, 9),
        ...data
      };
      setExpenses(prev => [...prev, newExpense]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide" dir="rtl">
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="text-right">
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">المصاريف</h2>
          <p className="text-gray-500 font-medium mt-1">تتبع نفقات العمل والمصاريف التشغيلية.</p>
        </div>
        <div className="flex gap-4">
           <div className="clay-card px-6 py-3 flex items-center gap-4 border-clay-danger/20">
              <div className="w-10 h-10 rounded-xl bg-clay-danger/10 flex items-center justify-center text-clay-danger">
                 <ArrowUpCircle size={20} />
              </div>
              <div className="text-right">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">إجمالي المصاريف</p>
                 <p className="text-xl font-black text-gray-900">{totalExpenses.toLocaleString()} د.ع</p>
              </div>
           </div>
          <button 
            onClick={() => handleOpenModal()}
            className="clay-button-primary px-8 py-3 flex items-center gap-2 font-bold whitespace-nowrap bg-clay-danger shadow-clay-danger/20"
          >
            <Plus size={20} />
            <span>إضافة مصروف</span>
          </button>
        </div>
      </header>

      <div className="clay-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">المصروف</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">الفئة</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">التاريخ</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-right">المبلغ</th>
                <th className="px-8 py-6 font-black text-gray-400 uppercase text-xs tracking-widest text-left">أدوات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(expense => (
                <tr key={expense.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4 justify-start">
                      <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                        <Receipt size={18} />
                      </div>
                      <span className="font-bold text-gray-900">{expense.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wide">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-gray-500 font-medium font-sans">
                    {new Date(expense.date).toLocaleDateString('ar-IQ')}
                  </td>
                  <td className="px-8 py-6 font-black text-clay-danger">{expense.amount.toLocaleString()} د.ع</td>
                  <td className="px-8 py-6 text-left">
                    <div className="flex justify-start gap-2">
                      <button 
                        onClick={() => handleOpenModal(expense)}
                        className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-gray-300 hover:text-clay-accent transition-all"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteExpense(expense.id)}
                        className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-gray-300 hover:text-clay-danger transition-all"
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
             لم يتم تسجيل أي مصاريف تطابق بحثك.
          </div>
        )}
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
                {editingExpense ? 'تعديل المصروف' : 'إضافة مصروف جديد'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6 text-right">
                <div className="space-y-4">
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">وصف المصروف</label>
                      <input
                        type="text"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.title}
                        onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      />
                   </div>
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">المبلغ (د.ع)</label>
                      <input
                        type="number"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.amount}
                        onChange={e => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                      />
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
                   <div className="text-right">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">التاريخ</label>
                      <input
                        type="date"
                        required
                        className="clay-input w-full mt-1 text-right"
                        value={formData.date}
                        onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
                      />
                   </div>
                </div>

                <button type="submit" className="clay-button-primary w-full py-4 font-black shadow-xl mt-8 bg-clay-danger shadow-clay-danger/20">
                  {editingExpense ? 'حفظ التغييرات' : 'إضافة المصروف'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
