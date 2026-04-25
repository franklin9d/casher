import { Store, MapPin, Phone, Save, Receipt, Camera, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Settings() {
  const [storeInfo, setStoreInfo] = useState(() => {
    const saved = localStorage.getItem('clay_settings');
    return saved ? JSON.parse(saved) : {
      name: 'كلاي ستور',
      address: 'بغداد - شارع المتنبي',
      phone: '0770XXXXXXX',
      currency: 'د.ع',
      taxRate: 0
    };
  });

  const saveSettings = () => {
    localStorage.setItem('clay_settings', JSON.stringify(storeInfo));
    alert('تم حفظ الإعدادات بنجاح!');
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto scrollbar-hide" dir="rtl">
      <header className="mb-12 text-right">
        <h2 className="text-4xl font-bold text-gray-900 tracking-tight">الإعدادات</h2>
        <p className="text-gray-500 font-medium mt-1">تخصيص متجرك وتفاصيل فواتيرك.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="clay-card p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2 justify-start">
             <Store size={20} className="text-clay-accent" />
             <span>تفاصيل المتجر</span>
          </h3>
          
          <div className="space-y-6">
            <div className="text-right">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">اسم المتجر</label>
              <input
                type="text"
                className="clay-input w-full mt-1 text-right"
                value={storeInfo.name}
                onChange={e => setStoreInfo({...storeInfo, name: e.target.value})}
              />
            </div>
            <div className="text-right">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">العنوان</label>
              <input
                type="text"
                className="clay-input w-full mt-1 text-right"
                value={storeInfo.address}
                onChange={e => setStoreInfo({...storeInfo, address: e.target.value})}
              />
            </div>
            <div className="text-right">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">رقم الهاتف</label>
              <input
                type="text"
                className="clay-input w-full mt-1 text-right"
                value={storeInfo.phone}
                onChange={e => setStoreInfo({...storeInfo, phone: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="clay-card p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2 justify-start">
             <Receipt size={20} className="text-clay-accent" />
             <span>إعدادات الفواتير</span>
          </h3>
          
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-right">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">العملة</label>
                <input
                  type="text"
                  className="clay-input w-full mt-1 text-right"
                  value={storeInfo.currency}
                  onChange={e => setStoreInfo({...storeInfo, currency: e.target.value})}
                />
              </div>
              <div className="text-right">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">نسبة الضريبة (%)</label>
                <input
                  type="number"
                  className="clay-input w-full mt-1 text-right"
                  value={storeInfo.taxRate}
                  onChange={e => setStoreInfo({...storeInfo, taxRate: e.target.value})}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                     <Camera size={16} className="text-gray-400" />
                     <span className="text-sm font-bold text-gray-700">تفعيل الكاميرا للباركود</span>
                  </div>
                  <div className="w-12 h-6 bg-clay-success rounded-full flex items-center justify-end p-1">
                     <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                  </div>
               </div>
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <Bell size={16} className="text-gray-400" />
                     <span className="text-sm font-bold text-gray-700">تنبيهات انخفاض المخزون</span>
                  </div>
                  <div className="w-12 h-6 bg-clay-success rounded-full flex items-center justify-end p-1">
                     <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <button 
          onClick={saveSettings}
          className="clay-button-primary px-12 py-4 flex items-center gap-4 text-lg font-black"
        >
          <Save size={24} />
          <span>حفظ كافة الإعدادات</span>
        </button>
      </div>
    </div>
  );
}
