import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';
import { Sale } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface DashboardProps {
  sales: Sale[];
}

const data = [
  { name: 'السبت', sales: 4000, profit: 2400 },
  { name: 'الأحد', sales: 3000, profit: 1398 },
  { name: 'الأثنين', sales: 2000, profit: 9800 },
  { name: 'الثلاثاء', sales: 2780, profit: 3908 },
  { name: 'الأربعاء', sales: 1890, profit: 4800 },
  { name: 'الخميس', sales: 2390, profit: 3800 },
  { name: 'الجمعة', sales: 3490, profit: 4300 },
];

export default function Dashboard({ sales }: DashboardProps) {
  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const totalSalesCount = sales.length;

  const stats = [
    { label: 'إجمالي الإيرادات', value: `${totalRevenue.toLocaleString()} د.ع`, change: '+12.5%', icon: DollarSign, color: 'bg-clay-primary' },
    { label: 'عدد المبيعات', value: totalSalesCount.toString(), change: '+8.2%', icon: ShoppingBag, color: 'bg-clay-secondary' },
    { label: 'العملاء الجدد', value: '89', change: '+5.4%', icon: Users, color: 'bg-clay-accent' },
    { label: 'هامش الربح', value: '24.5%', change: '-2.1%', icon: TrendingUp, color: 'bg-clay-success' },
  ];

  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide">
      <header className="mb-12">
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight">نظرة عامة</h2>
        <p className="text-gray-500 font-medium mt-1">مرحباً بك مجدداً! إليك ملخص نشاطك اليوم.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="clay-card p-8 flex items-start justify-between group">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">{stat.label}</p>
              <h3 className="text-2xl font-black text-gray-900 mb-2">{stat.value}</h3>
              <p className={stat.change.startsWith('+') ? "text-clay-success text-xs font-bold" : "text-clay-danger text-xs font-bold"}>
                {stat.change} <span className="text-gray-400 font-medium font-sans">مقارنة بالأسبوع الماضي</span>
              </p>
            </div>
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="clay-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-gray-900">تحليل الإيرادات</h3>
            <select className="bg-gray-50 border-none outline-none rounded-xl px-4 py-2 text-sm font-semibold text-gray-500 shadow-inner">
              <option>آخر 7 أيام</option>
              <option>آخر 30 يوم</option>
            </select>
          </div>
          <div className="h-80 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4DABF7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4DABF7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '20px', 
                    border: 'none', 
                    boxShadow: '20px 20px 50px rgba(0,0,0,0.05)',
                    padding: '15px',
                    textAlign: 'right'
                  }} 
                />
                <Area type="monotone" dataKey="sales" stroke="#4DABF7" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="clay-card p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-8">هوامش الربح</h3>
          <div className="h-80 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} />
                <Tooltip 
                   contentStyle={{ 
                    borderRadius: '20px', 
                    border: 'none', 
                    boxShadow: '20px 20px 50px rgba(0,0,0,0.05)',
                    padding: '15px'
                  }} 
                />
                <Bar dataKey="profit" fill="#FFB703" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
