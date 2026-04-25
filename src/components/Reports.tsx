import { BarChart3, TrendingDown, TrendingUp, PieChart, Download, FileText } from 'lucide-react';
import { Sale, Expense } from '../types';

interface ReportsProps {
  sales: Sale[];
  expenses: Expense[];
}

export default function Reports({ sales, expenses }: ReportsProps) {
  const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalSales - totalExpenses;

  const reportCards = [
    { label: 'إجمالي المبيعات', value: totalSales, icon: TrendingUp, color: 'text-clay-success', bg: 'bg-clay-success/10' },
    { label: 'إجمالي المصاريف', value: totalExpenses, icon: TrendingDown, color: 'text-clay-danger', bg: 'bg-clay-danger/10' },
    { label: 'صافي الربح', value: netProfit, icon: BarChart3, color: 'text-clay-accent', bg: 'bg-clay-accent/10' },
  ];

  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide" dir="rtl">
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="text-right">
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">التقارير المالية</h2>
          <p className="text-gray-500 font-medium mt-1">تحليل شامل للأداء المالي والأرباح والخسائر.</p>
        </div>
        <div className="flex gap-4">
          <button className="clay-button-secondary px-6 py-3 flex items-center gap-2 font-bold bg-white text-gray-500">
            <Download size={20} />
            <span>تحميل تقرير PDF</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {reportCards.map((card, i) => (
          <div key={i} className="clay-card p-8 flex items-center gap-6">
            <div className={`w-16 h-16 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center shadow-inner`}>
              <card.icon size={32} />
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{card.label}</p>
              <p className={`text-2xl font-black ${card.color}`}>{card.value.toLocaleString()} د.ع</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="clay-card p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2 justify-end">
            <span>ملخص العمليات</span>
            <PieChart size={20} className="text-clay-accent" />
          </h3>
          <div className="space-y-6">
             <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
                <span className="font-bold text-gray-900">{sales.length}</span>
                <span className="text-gray-500 font-medium font-sans">عدد الفواتير الصادرة</span>
             </div>
             <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
                <span className="font-bold text-gray-900">{expenses.length}</span>
                <span className="text-gray-500 font-medium font-sans">عدد المصاريف المسجلة</span>
             </div>
             <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
                <span className="font-bold text-clay-success">%{totalSales > 0 ? ((netProfit / totalSales) * 100).toFixed(1) : 0}</span>
                <span className="text-gray-500 font-medium font-sans">هامش الربح الصافي</span>
             </div>
          </div>
        </div>

        <div className="clay-card p-8 flex flex-col items-center justify-center text-center space-y-4">
           <div className="w-20 h-20 rounded-full bg-clay-primary/10 flex items-center justify-center text-clay-accent">
              <FileText size={40} />
           </div>
           <h3 className="text-xl font-bold text-gray-900">التقارير المتقدمة</h3>
           <p className="text-gray-500 text-sm max-w-xs mx-auto">اربط حسابك بالمحاسب القانوني أو قم بتصدير البيانات بصيغ متقدمة للتحليل العميق.</p>
           <button className="clay-button-primary px-8 py-3 font-bold mt-4">
              فتح أدوات التحليل
           </button>
        </div>
      </div>
    </div>
  );
}
