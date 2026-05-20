/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useApp } from '../context/AppContext';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { 
  Leaf, 
  BookOpen, 
  Users, 
  Star, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export default function OverviewPage() {
  const { db, navigate } = useApp();
  const { products, blog, testimonials, subscribers, orders } = db;

  // Compute stats
  const activeProducts = products.filter(p => p.status === 'active').length;
  const publishedArts = blog.filter(b => b.status === 'published').length;
  const reviewsCount = testimonials.length;
  const subsCount = subscribers.length;

  // Mock Visit Data formatted for Recharts
  const visitData = [
    { name: 'السبت', زيارات: 420 },
    { name: 'الأحد', زيارات: 380 },
    { name: 'الإثنين', زيارات: 510 },
    { name: 'الثلاثاء', زيارات: 490 },
    { name: 'الأربعاء', زيارات: 620 },
    { name: 'الخميس', زيارات: 580 },
    { name: 'الجمعة', زيارات: 710 },
  ];

  // Category Pie Data derived dynamically from products or mock
  const categoryData = [
    { name: 'نوم وراحة', value: 35 },
    { name: 'تركيز وطاقة', value: 28 },
    { name: 'مناعة وصحة', value: 22 },
    { name: 'هضم وتوازن', value: 15 },
  ];
  const COLORS = ['#c9a84c', '#7a9a6e', '#3498db', '#e74c3c'];

  // Safe status badges for orders
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'قيد التنفيذ':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-500">قيد التنفيذ</span>;
      case 'تم الشحن':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-500">تم الشحن</span>;
      case 'تم التسليم':
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-500">تم التسليم</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/15 text-rose-500">ملغي</span>;
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Cards stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => navigate('products')}
          className="bg-[#1f2815] hover:border-[#789b64]/30 active:scale-[0.99] border border-[#789b64]/13 transition-all duration-200 cursor-pointer p-5 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="text-3xl">📦</span>
            <Leaf className="h-5 w-5 text-[#c9a84c] opacity-40 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-2xl font-bold text-[#dde8c8]">{activeProducts}</p>
          <p className="text-xs text-[#8fa87a] mt-1">منتج نشط في القائمة</p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-500 font-medium mt-3">
            <span>↑ 2 هذا الشهر</span>
          </div>
          <div className="absolute top-[-30px] left-[-30px] w-24 h-24 rounded-full bg-[#c9a84c]/5 pointer-events-none group-hover:scale-125 transition-transform" />
        </div>

        <div 
          onClick={() => navigate('blog')}
          className="bg-[#1f2815] hover:border-[#789b64]/30 active:scale-[0.99] border border-[#789b64]/13 transition-all duration-200 cursor-pointer p-5 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="text-3xl">📝</span>
            <BookOpen className="h-5 w-5 text-[#7a9a6e] opacity-40 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-2xl font-bold text-[#dde8c8]">{publishedArts}</p>
          <p className="text-xs text-[#8fa87a] mt-1">دراسة ومقالة منشورة</p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-500 font-medium mt-3">
            <span>↑ 1 هذا الأسبوع</span>
          </div>
          <div className="absolute top-[-30px] left-[-30px] w-24 h-24 rounded-full bg-[#7a9a6e]/5 pointer-events-none group-hover:scale-125 transition-transform" />
        </div>

        <div 
          onClick={() => navigate('newsletter')}
          className="bg-[#1f2815] hover:border-[#789b64]/30 active:scale-[0.99] border border-[#789b64]/13 transition-all duration-200 cursor-pointer p-5 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="text-3xl">👥</span>
            <Users className="h-5 w-5 text-sky-400 opacity-40 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-2xl font-bold text-[#dde8c8]">50K + {subsCount}</p>
          <p className="text-xs text-[#8fa87a] mt-1">متابع مسجل بالنشرة</p>
          <div className="flex items-center gap-1 text-[11px] text-emerald-500 font-medium mt-3">
            <span>↑ 3.2% التفاعل</span>
          </div>
          <div className="absolute top-[-30px] left-[-30px] w-24 h-24 rounded-full bg-sky-400/5 pointer-events-none group-hover:scale-125 transition-transform" />
        </div>

        <div 
          onClick={() => navigate('testimonials')}
          className="bg-[#1f2815] hover:border-[#789b64]/30 active:scale-[0.99] border border-[#789b64]/13 transition-all duration-200 cursor-pointer p-5 rounded-2xl relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="text-3xl">⭐</span>
            <Star className="h-5 w-5 text-amber-400 opacity-40 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-2xl font-bold text-[#dde8c8]">{reviewsCount}</p>
          <p className="text-xs text-[#8fa87a] mt-1">تقييم عملاء معلق</p>
          <div className="flex items-center gap-1 text-[11px] text-[#c9a84c] font-medium mt-3">
            <span>متوسط ★ 4.9</span>
          </div>
          <div className="absolute top-[-30px] left-[-30px] w-24 h-24 rounded-full bg-amber-400/5 pointer-events-none group-hover:scale-125 transition-transform" />
        </div>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1f2815] border border-[#789b64]/13 p-6 rounded-2xl flex flex-col h-[320px]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-[15px] font-bold text-[#dde8c8]">حركات تفاعلات الزوار اليومية</h3>
              <p className="text-xs text-[#8fa87a] mt-0.5">معدل تصفح المنصة والموقع الإلكتروني</p>
            </div>
            <span className="bg-emerald-500/10 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              <span>+14.3%</span>
            </span>
          </div>
          <div className="flex-1 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visitData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(120, 155, 100, 0.08)" />
                <XAxis dataKey="name" stroke="#8fa87a" fontSize={11} />
                <YAxis stroke="#8fa87a" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2815', 
                    borderColor: 'rgba(120,155,100,0.13)', 
                    color: '#dde8c8',
                    fontFamily: 'sans-serif',
                    borderRadius: '8px'
                  }} 
                />
                <Area type="monotone" dataKey="زيارات" stroke="#c9a84c" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVisits)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1f2815] border border-[#789b64]/13 p-6 rounded-2xl flex flex-col h-[320px]">
          <h3 className="text-[15px] font-bold text-[#dde8c8] mb-1">المبيعات بحسب فئة الخلطة</h3>
          <p className="text-xs text-[#8fa87a] mb-6">احصائية التفضيل للمجتمع</p>
          <div className="flex-1 flex justify-center items-center" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2815', 
                    borderColor: 'rgba(120,155,100,0.13)', 
                    color: '#dde8c8',
                    borderRadius: '8px'
                  }} 
                />
                <Legend 
                  layout="horizontal" 
                  align="center" 
                  verticalAlign="bottom" 
                  iconSize={10} 
                  wrapperStyle={{ fontSize: 11, color: '#8fa87a' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activities and Best Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl flex flex-col h-[360px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[15px] font-bold text-[#dde8c8] flex items-center gap-2">
              <Clock className="h-4.5 w-4.5 text-[#c9a84c]" />
              <span>آخر النشاطات الحاصلة</span>
            </h3>
            <button onClick={() => navigate('orders')} className="text-xs text-[#c9a84c] hover:underline cursor-pointer">عرض تفاصيل الطلبات</button>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
            <div className="flex gap-3.5 items-start p-2.5 rounded-xl hover:bg-[#789b64]/5 transition-colors">
              <span className="h-8.5 w-8.5 rounded-lg bg-[#c9a84c]/15 text-[#c9a84c] flex items-center justify-center text-sm shrink-0">🛒</span>
              <div>
                <p className="text-xs text-[#dde8c8] font-medium font-sans">طلب جديد بالمتجر — محمد النجدي اشترى خلطة سكينة × 2</p>
                <p className="text-[10px] text-[#5a7050] font-medium mt-1">منذ ١٢ دقيقة</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start p-2.5 rounded-xl hover:bg-[#789b64]/5 transition-colors">
              <span className="h-8.5 w-8.5 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-sm shrink-0">👥</span>
              <div>
                <p className="text-xs text-[#dde8c8] font-medium font-sans">مشترك مضاف في النشرة — جود القحطاني تم تسجيلها</p>
                <p className="text-[10px] text-[#5a7050] font-medium mt-1">منذ ٣٨ دقيقة</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start p-2.5 rounded-xl hover:bg-[#789b64]/5 transition-colors">
              <span className="h-8.5 w-8.5 rounded-lg bg-sky-500/15 text-sky-400 flex items-center justify-center text-sm shrink-0">📝</span>
              <div>
                <p className="text-xs text-[#dde8c8] font-medium font-sans">تحديث مقالة بالمدونة — تم تعديل مقالة "٥ أعشاب تساعدك على النوم عميقاً"</p>
                <p className="text-[10px] text-[#5a7050] font-medium mt-1">منذ ساعتين</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start p-2.5 rounded-xl hover:bg-[#789b64]/5 transition-colors">
              <span className="h-8.5 w-8.5 rounded-lg bg-red-500/15 text-red-400 flex items-center justify-center text-sm shrink-0">⭐</span>
              <div>
                <p className="text-xs text-[#dde8c8] font-medium font-sans">تقييم ممتاز جديد — العميل يكتب "ترياق هو المكمل الملهم لطبيعتنا"</p>
                <p className="text-[10px] text-[#5a7050] font-medium mt-1">منذ ٤ ساعات</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl flex flex-col h-[360px]">
          <h3 className="text-[15px] font-bold text-[#dde8c8] mb-4">أكثر المنتجات والخلطات طلباً</h3>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-[#789b64]/13 text-[#8fa87a] text-xs font-semibold">
                  <th className="pb-3 pt-1 pl-4">الخلطة العشبية</th>
                  <th className="pb-3 pt-1">عدد المبيعات</th>
                  <th className="pb-3 pt-1 text-left">معدل التفضيل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#789b64]/5">
                <tr>
                  <td className="py-3.5 pl-4 flex items-center gap-2 text-[#dde8c8] font-medium">
                    <span>خلطة سكينة</span>
                    <span className="text-base text-[#c9a84c]">🌿</span>
                  </td>
                  <td className="py-3.5 text-[#dde8c8]">342 علبة</td>
                  <td className="py-3.5 text-left">
                    <span className="px-2 py-0.5 rounded-md text-[10px] bg-[#c9a84c]/15 text-[#c9a84c] font-bold font-sans">28%</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pl-4 flex items-center gap-2 text-[#dde8c8] font-medium">
                    <span>خلطة تركيز</span>
                    <span className="text-base text-[#c9a84c]">🧠</span>
                  </td>
                  <td className="py-3.5 text-[#dde8c8]">281 علبة</td>
                  <td className="py-3.5 text-left">
                    <span className="px-2 py-0.5 rounded-md text-[10px] bg-sky-500/15 text-sky-400 font-bold font-sans">23%</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pl-4 flex items-center gap-2 text-[#dde8c8] font-medium">
                    <span>خلطة طاقة</span>
                    <span className="text-base text-[#c9a84c]">⚡</span>
                  </td>
                  <td className="py-3.5 text-[#dde8c8]">195  علبة</td>
                  <td className="py-3.5 text-left">
                    <span className="px-2 py-0.5 rounded-md text-[10px] bg-emerald-500/15 text-emerald-450 font-bold font-sans">16%</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pl-4 flex items-center gap-2 text-[#dde8c8] font-medium">
                    <span>خلطة مناعة</span>
                    <span className="text-base text-[#c9a84c]">🛡</span>
                  </td>
                  <td className="py-3.5 text-[#dde8c8]">167 علبة</td>
                  <td className="py-3.5 text-left">
                    <span className="px-2 py-0.5 rounded-md text-[10px] bg-gray-400/20 text-[#8fa87a] font-bold font-sans">14%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
