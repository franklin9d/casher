import { LayoutDashboard, ShoppingCart, Package, Receipt, Users, Truck, Wallet, FileBarChart, Settings, LogOut } from 'lucide-react';
import { AppSection } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface SidebarProps {
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
  { id: 'pos', icon: ShoppingCart, label: 'الكاشير' },
  { id: 'inventory', icon: Package, label: 'المخزون' },
  { id: 'sales', icon: Receipt, label: 'المبيعات' },
  { id: 'customers', icon: Users, label: 'العملاء' },
  { id: 'suppliers', icon: Truck, label: 'الموردين' },
  { id: 'expenses', icon: Wallet, label: 'المصاريف' },
  { id: 'reports', icon: FileBarChart, label: 'التقارير' },
  { id: 'settings', icon: Settings, label: 'الإعدادات' },
] as const;

export default function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <aside className="w-64 flex-shrink-0 h-[calc(100vh-2rem)] flex flex-col gap-4 ml-4">
      <div className="clay-card p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-clay-primary rounded-xl flex items-center justify-center shadow-lg">
          <Truck className="text-white w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-clay-accent">كاشير برو</h1>
          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest leading-none">Business v2.0</p>
        </div>
      </div>

      <nav className="clay-card flex-1 p-4 flex flex-col gap-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 transition-all duration-300 relative group",
              activeSection === item.id 
                ? "clay-card-inset text-clay-accent" 
                : "text-gray-400 hover:text-clay-accent sidebar-item"
            )}
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-clay-primary/10 rounded-2xl z-0"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <item.icon className={cn("w-4 h-4 relative z-10", activeSection === item.id ? "text-clay-accent" : "text-gray-400 group-hover:text-clay-accent")} />
            <span className="font-bold relative z-10 text-xs">{item.label}</span>
          </button>
        ))}
      </nav>

      <button className="clay-card p-4 flex items-center gap-3 text-gray-400 hover:text-clay-danger group transition-all mt-auto">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:bg-red-50 transition-colors">
          <LogOut className="w-4 h-4" />
        </div>
        <span className="font-bold text-xs">تسجيل الخروج</span>
      </button>
    </aside>
  );
}
