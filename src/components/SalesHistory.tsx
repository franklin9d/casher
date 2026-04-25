import { Receipt, Calendar, User, ArrowLeft, Banknote, CreditCard, ShoppingCart } from 'lucide-react';
import { Sale } from '../types';

interface SalesHistoryProps {
  sales: Sale[];
}

export default function SalesHistory({ sales }: SalesHistoryProps) {
  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide" dir="rtl">
      <header className="mb-12 text-right">
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight">سجلات المبيعات</h2>
        <p className="text-gray-500 font-medium mt-1">سجل مفصل لجميع المعاملات والمدفوعات.</p>
      </header>

      <div className="space-y-6">
        {sales.length === 0 ? (
          <div className="clay-card py-20 flex flex-col items-center justify-center text-gray-400 gap-4 opacity-50">
             <Receipt size={64} strokeWidth={1.5} />
             <p className="font-bold text-xl">لا توجد مبيعات مسجلة حتى الآن.</p>
          </div>
        ) : (
          sales.map((sale) => (
            <div key={sale.id} className="clay-card p-8 flex flex-col md:flex-row md:items-center justify-between gap-8 group">
              <div className="flex items-center gap-6 justify-start text-right">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-clay-accent shadow-inner">
                  <Receipt size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 justify-start">
                    <span className="font-black text-lg text-gray-900 uppercase">#{sale.id.slice(0, 8)}</span>
                    <span className="bg-clay-success/10 text-clay-success px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      مكتمل
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-400 justify-start">
                    <div className="flex items-center gap-1.5 font-sans">
                      <Calendar size={12} />
                      {new Date(sale.timestamp).toLocaleString('ar-IQ')}
                    </div>
                    <div className="flex items-center gap-1.5 tracking-wider">
                      <PaymentIcon type={sale.paymentMethod} />
                      {sale.paymentMethod === 'cash' ? 'نقدي' : sale.paymentMethod === 'card' ? 'بطاقة' : 'تحويل'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center space-x-reverse -space-x-3 overflow-hidden">
                {sale.items.map((item, i) => (
                  <img 
                    key={i} 
                    src={item.image} 
                    alt="" 
                    className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm transition-transform group-hover:scale-110"
                    title={`${item.name} x${item.quantity}`} 
                  />
                ))}
              </div>

              <div className="flex items-center gap-8 text-right">
                 <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">المبلغ الإجمالي</p>
                    <p className="text-3xl font-black text-clay-accent">{sale.total.toLocaleString()} د.ع</p>
                 </div>
                 <button className="clay-button bg-white p-4 text-gray-400 hover:text-clay-accent transition-all shadow-md group-hover:scale-110">
                    <ArrowLeft size={20} />
                 </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function PaymentIcon({ type }: { type: string }) {
  if (type === 'card') return <CreditCard size={14} className="text-clay-accent" />;
  if (type === 'cash') return <Banknote size={14} className="text-clay-success" />;
  return <ShoppingCart size={14} className="text-clay-secondary" />;
}
