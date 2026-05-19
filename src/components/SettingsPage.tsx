/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings, 
  Settings2, 
  Truck, 
  Rss, 
  HelpCircle, 
  Sliders, 
  Save, 
  Smartphone, 
  Contact 
} from 'lucide-react';

export default function SettingsPage() {
  const { db, updateSettings, showToast } = useApp();
  const { settings } = db;

  // Local state initialized with context DB settings
  const [formData, setFormData] = useState(() => ({ ...settings }));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (name: keyof typeof settings) => {
    setFormData((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6 font-sans">
      {/* Save Action Header */}
      <div className="flex justify-between items-center bg-[#1f2815] border border-[#789b64]/13 p-4.5 rounded-xl">
        <p className="text-xs text-[#8fa87a]">
          قم بإعادة صياغة الخصائص والخصائص الوظيفية وهوية منصة ترياق بأكملها.
        </p>
        <button
          type="submit"
          className="bg-[#27ae60] hover:bg-[#218c4e] text-white text-xs font-bold px-5 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
        >
          <Save className="h-4 w-4" />
          <span>حفظ التغييرات الكلي</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* General branding settings */}
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-[14px] font-bold text-[#dde8c8] pb-3 border-b border-[#789b64]/13 flex items-center gap-2">
            <Settings2 className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>بيانات الهوية والبراند الرئيسي</span>
          </h3>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">اسم المنصة العرقى</label>
            <input
              type="text"
              name="sitename"
              value={formData.sitename}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">رابط لوجو المنصة (Asset URI)</label>
            <input
              type="text"
              name="logo"
              value={formData.logo}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-left focus:outline-none focus:border-[#c9a84c]"
              dir="ltr"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">سنة التأسيس</label>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">أعضاء المجتمع</label>
              <input
                type="text"
                name="members"
                value={formData.members}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">أصناف الخلطات</label>
              <input
                type="text"
                name="blends"
                value={formData.blends}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Shipping configurations */}
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-[14px] font-bold text-[#dde8c8] pb-3 border-b border-[#789b64]/13 flex items-center gap-2">
            <Truck className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>سياسات الشحن واللوجستيات</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الحد الأدنى للشحن المجاني (ريال)</label>
              <input
                type="text"
                name="freeship"
                value={formData.freeship}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">سعر الشحن الافتراضي (ريال)</label>
              <input
                type="text"
                name="shipfee"
                value={formData.shipfee}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">المدة المتوقعة لوصول الطرد (أيام)</label>
              <input
                type="text"
                name="shipdays"
                value={formData.shipdays}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">مدة حماية واستبدال البضائع (أيام)</label>
              <input
                type="text"
                name="refunddays"
                value={formData.refunddays}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Contact info details */}
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-[14px] font-bold text-[#dde8c8] pb-3 border-b border-[#789b64]/13 flex items-center gap-2">
            <Contact className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>معلومات التواصل الرسمية</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">البريد الإلكتروني للإدارة</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
                dir="ltr"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">رقم هاتف المنصة</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">العنوان الإقليمي أو الفعلي</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
            />
          </div>
        </div>

        {/* Social networks contact info */}
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
          <h3 className="text-[14px] font-bold text-[#dde8c8] pb-3 border-b border-[#789b64]/13 flex items-center gap-2">
            <Smartphone className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>مواقع وقنوات التواصل الاجتماعي</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">حساب انستغرام</label>
              <input
                type="text"
                name="ig"
                value={formData.ig}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
                dir="ltr"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">حساب تويتر (X)</label>
              <input
                type="text"
                name="tw"
                value={formData.tw}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">حساب سناب شات</label>
              <input
                type="text"
                name="snap"
                value={formData.snap}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
                dir="ltr"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">حساب تيك توك</label>
              <input
                type="text"
                name="tt"
                value={formData.tt}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Feature Switches / On/Of Toggles */}
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm md:col-span-2 space-y-4">
          <h3 className="text-[14px] font-bold text-[#dde8c8] pb-3 border-b border-[#789b64]/13 flex items-center gap-2">
            <Sliders className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>مفاتيح وتخصيص ميزات صفحات الموقع</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="flex items-center justify-between p-3.5 bg-[#283317]/40 rounded-xl border border-[#789b64]/5">
              <div>
                <p className="text-xs font-bold text-[#dde8c8] leading-tight">اختبار مستشار التوصية</p>
                <p className="text-[10px] text-[#8fa87a] mt-0.5">إظهار/إخفاء صفحة الفحص</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.showQuiz} 
                  onChange={() => handleCheckboxChange('showQuiz')}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#314020] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#8fa87a] peer-checked:after:bg-[#c9a84c] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#c9a84c]/20 peer-checked:border-[#c9a84c] border border-[#5a7050]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#283317]/40 rounded-xl border border-[#789b64]/5">
              <div>
                <p className="text-xs font-bold text-[#dde8c8] leading-tight">مجلة ومدونة ترياق</p>
                <p className="text-[10px] text-[#8fa87a] mt-0.5">إظهار/إخفاء صفحة المقالات</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.showBlog} 
                  onChange={() => handleCheckboxChange('showBlog')}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#314020] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#8fa87a] peer-checked:after:bg-[#c9a84c] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#c9a84c]/20 peer-checked:border-[#c9a84c] border border-[#5a7050]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#283317]/40 rounded-xl border border-[#789b64]/5">
              <div>
                <p className="text-xs font-bold text-[#dde8c8] leading-tight">نموذج النشرة البريدية</p>
                <p className="text-[10px] text-[#8fa87a] mt-0.5">إشراك المشتركين في الفوتر</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.showNewsletter} 
                  onChange={() => handleCheckboxChange('showNewsletter')}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#314020] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#8fa87a] peer-checked:after:bg-[#c9a84c] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#c9a84c]/20 peer-checked:border-[#c9a84c] border border-[#5a7050]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#283317]/40 rounded-xl border border-[#789b64]/5">
              <div>
                <p className="text-xs font-bold text-[#dde8c8] leading-tight">آراء وتقييمات العملاء</p>
                <p className="text-[10px] text-[#8fa87a] mt-0.5">مراجعة قسم آراء مجتمع ترياق</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.showReviews} 
                  onChange={() => handleCheckboxChange('showReviews')}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#314020] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#8fa87a] peer-checked:after:bg-[#c9a84c] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#c9a84c]/20 peer-checked:border-[#c9a84c] border border-[#5a7050]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#283317]/40 rounded-xl border border-[#789b64]/5">
              <div>
                <p className="text-xs font-bold text-[#dde8c8] leading-tight">شاشة التحميل اللوجستي (Loader)</p>
                <p className="text-[10px] text-[#8fa87a] mt-0.5">تفعيل المظهر الحركي للمتصفح</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.showLoader} 
                  onChange={() => handleCheckboxChange('showLoader')}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#314020] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#8fa87a] peer-checked:after:bg-[#c9a84c] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#c9a84c]/20 peer-checked:border-[#c9a84c] border border-[#5a7050]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#283317]/40 rounded-xl border border-[#789b64]/5">
              <div>
                <p className="text-xs font-bold text-[#dde8c8] leading-tight">شريط الإحصائيات الدوار (Marquee)</p>
                <p className="text-[10px] text-[#8fa87a] mt-0.5">تفعيل نصوص الإشهار المتحركة</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.showMarquee} 
                  onChange={() => handleCheckboxChange('showMarquee')}
                  className="sr-only peer"
                />
                <div className="w-10 h-5 bg-[#314020] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-[#8fa87a] peer-checked:after:bg-[#c9a84c] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#c9a84c]/20 peer-checked:border-[#c9a84c] border border-[#5a7050]"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
