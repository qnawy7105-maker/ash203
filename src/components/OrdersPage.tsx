/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';
import { Search, ShoppingBag, ShoppingCart, Plus, CheckCircle, RefreshCw, XCircle } from 'lucide-react';

export default function OrdersPage() {
  const { db, addDemoOrder, updateOrderStatus } = useApp();
  const { orders } = db;

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          o.product.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          o.id.toString().includes(searchTerm);
    const matchesStatus = !statusFilter || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getBadgeColors = (status: Order['status']) => {
    switch (status) {
      case 'قيد التنفيذ':
        return 'bg-amber-500/15 text-amber-500 border border-amber-500/10';
      case 'تم الشحن':
        return 'bg-sky-500/15 text-sky-500 border border-sky-500/10';
      case 'تم التسليم':
        return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/10';
      case 'ملغي':
        return 'bg-rose-500/15 text-rose-450 border border-rose-500/10';
      default:
        return 'bg-zinc-500/15 text-zinc-400';
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Search and filters bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#1f2815] border border-[#789b64]/13 p-4 rounded-xl shadow-sm">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-2.5 h-4.5 w-4.5 text-[#8fa87a] pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث برقم طلب أو اسم العميل..."
              className="w-full bg-[#283317] border border-[#789b64]/13 rounded-lg py-2.5 pl-4 pr-10 text-xs text-[#dde8c8] placeholder-[#5a7050] focus:outline-none focus:border-[#c9a84c] transition-colors"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#283317] border border-[#789b64]/13 text-[#dde8c8] text-xs font-semibold py-2.5 px-3.5 rounded-lg focus:outline-none focus:border-[#c9a84c]"
          >
            <option value="">كل حالات الشحن</option>
            <option value="قيد التنفيذ">قيد التنفيذ</option>
            <option value="تم الشحن">تم الشحن</option>
            <option value="تم التسليم">تم التسليم</option>
            <option value="ملغي">ملغي</option>
          </select>
        </div>

        <button
          onClick={addDemoOrder}
          className="bg-[#283317] text-[#8fa87a] hover:text-[#c9a84c] hover:border-[#c9a84c] text-xs font-bold border border-[#789b64]/22 px-4.5 py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Plus className="h-4 w-4 text-[#c9a84c]" />
          <span>إضافة طلب تجريبي</span>
        </button>
      </div>

      {/* Orders table */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 rounded-2xl overflow-hidden shadow-sm">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center justify-center">
            <ShoppingCart className="h-12 w-12 text-[#8fa87a] opacity-30 mb-3" />
            <p className="text-sm text-[#8fa87a]">لا توجد طلبات تطابق معايير الفرز</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs items-center justify-center">
              <thead>
                <tr className="bg-[#283317]/20 border-b border-[#789b64]/13 text-[#8fa87a] font-bold text-[11px] uppercase tracking-wider">
                  <th className="p-4 pl-6">رقم الطلب</th>
                  <th className="p-4">اسم العميل</th>
                  <th className="p-4">المنتجات الكمية</th>
                  <th className="p-4">جملة المبلغ</th>
                  <th className="p-4">التاريخ</th>
                  <th className="p-4">الحالة</th>
                  <th className="p-4 text-left">الإجراءات والعمليات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#789b64]/5">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#789b64]/3 transition-colors">
                    <td className="p-4 pl-6 font-bold text-[#8fa87a] font-sans">#{o.id}</td>
                    <td className="p-4 text-[#dde8c8] font-bold">{o.customer}</td>
                    <td className="p-4 text-[#dde8c8] font-sans">{o.product}</td>
                    <td className="p-4 text-[#c9a84c] font-bold font-sans">{o.total} ريال</td>
                    <td className="p-4 text-[#8fa87a] font-sans">{o.date}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-black ${getBadgeColors(o.status)}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-4 text-left">
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value as Order['status'])}
                        className="bg-[#283317] border border-[#789b64]/13 text-[#dde8c8] text-[11px] font-bold py-1 px-2.5 rounded-lg focus:outline-none focus:border-[#c9a84c]"
                      >
                        <option value="قيد التنفيذ">قيد التنفيذ</option>
                        <option value="تم الشحن">تم الشحن</option>
                        <option value="تم التسليم">تم التسليم</option>
                        <option value="ملغي">ملغي</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
