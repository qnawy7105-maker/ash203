/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageName } from '../types';
import { Plus, User, Zap, Sparkles, FolderPlus, FilePlus, Star, Mail } from 'lucide-react';

interface TopbarProps {
  onOpenQuickAdd: () => void;
}

export default function Topbar({ onOpenQuickAdd }: TopbarProps) {
  const { activePage } = useApp();

  const pagesMap: Record<PageName, { title: string; sub: string }> = {
    overview: { title: 'نظرة عامة', sub: 'مرحباً بك في لوحة تحكم ترياق العشبية الفاخرة' },
    products: { title: 'إدارة المنتجات', sub: 'إضافة وتعديل وحذف خلطات الشاي العشبية الفخمة والنشطة' },
    blog: { title: 'إدارة المدونة', sub: 'تأليف ونشر المقالات، الدراسات، والوصفات الطبية الواعية' },
    quiz: { title: 'إيجاد توليفة التوصية', sub: 'تخصيص أسئلة وإجابات اختبار التوصية بالمنتج العشبي الملائم' },
    testimonials: { title: 'آراء العملاء', sub: 'مراجعة آراء وتقييمات مجتمع ترياق للرفاهية الطبيعية' },
    content: { title: 'محتوى الصفحات', sub: 'تحديث نصوص، شعارات، وعناوين الموقع التعريفي والأقسام الحية' },
    newsletter: { title: 'النشرة البريدية', sub: 'إرسال الحملات البريدية المكتوبة بالذكاء الاصطناعي وتتبع المشتركين' },
    orders: { title: 'الطلبات والعمليات', sub: 'متابعة شحن وتوصيل طلبات خلطات الأعشاب المجهزة يدوياً' },
    settings: { title: 'الإعدادات العامة', sub: 'تخصيص الهوية البصرية، مستويات الشحن وثيم لوحة ترياق' }
  };

  const currentMeta = pagesMap[activePage] || { title: activePage, sub: '' };

  return (
    <header className="bg-[#1f2815] border-b border-[#789b64]/13 px-7 py-[15px] sticky top-0 z-[100] flex items-center justify-between font-sans">
      <div>
        <h2 className="text-lg font-bold text-[#dde8c8] tracking-tight">{currentMeta.title}</h2>
        <p className="text-xs text-[#8fa87a] mt-0.5">{currentMeta.sub}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenQuickAdd}
          className="bg-gradient-to-r from-[#c9a84c] to-[#a07c2a] text-[#26321c] text-[13px] font-bold px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-md shrink-0"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>إضافة سريعة</span>
        </button>

        <div 
          className="h-9 w-9 bg-[#283317] hover:border-[#c9a84c]/50 rounded-lg border border-[#789b64]/22 flex items-center justify-center text-sm cursor-pointer transition-colors"
          title="الملف الشخصي للإدارة"
        >
          <User className="h-4.5 w-4.5 text-[#dde8c8]" />
        </div>
      </div>
    </header>
  );
}
