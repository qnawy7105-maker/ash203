/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useApp } from '../context/AppContext';
import { PageName } from '../types';
import { 
  LayoutDashboard, 
  Leaf, 
  BookOpen, 
  Target, 
  Star, 
  Home, 
  Mail, 
  ShoppingCart, 
  Settings,
  ExternalLink
} from 'lucide-react';

export default function Sidebar() {
  const { db, activePage, navigate } = useApp();
  const { settings, products, blog, subscribers } = db;

  const handleNavClick = (page: PageName) => {
    navigate(page);
  };

  const navItems = [
    {
      id: 'overview',
      label: 'نظرة عامة',
      icon: LayoutDashboard,
      section: 'الرئيسية'
    },
    {
      id: 'products',
      label: 'المنتجات',
      icon: Leaf,
      section: 'المحتوى',
      badge: products.length
    },
    {
      id: 'blog',
      label: 'المدونة',
      icon: BookOpen,
      section: 'المحتوى',
      badge: blog.length,
      visible: settings.showBlog
    },
    {
      id: 'quiz',
      label: 'الاختبار',
      icon: Target,
      section: 'المحتوى',
      visible: settings.showQuiz
    },
    {
      id: 'testimonials',
      label: 'آراء العملاء',
      icon: Star,
      section: 'المحتوى',
      visible: settings.showReviews
    },
    {
      id: 'content',
      label: 'محتوى الصفحات',
      icon: Home,
      section: 'المحتوى'
    },
    {
      id: 'newsletter',
      label: 'النشرة البريدية',
      icon: Mail,
      section: 'التسويق',
      badge: subscribers.length,
      visible: settings.showNewsletter
    },
    {
      id: 'orders',
      label: 'الطلبات',
      icon: ShoppingCart,
      section: 'التسويق'
    },
    {
      id: 'settings',
      label: 'الإعدادات',
      icon: Settings,
      section: 'الإعدادات'
    }
  ];

  // Group items by section
  const sections = ['الرئيسية', 'المحتوى', 'التسويق', 'الإعدادات'];

  return (
    <aside className="w-64 bg-[#1f2815] border-l border-[#789b64]/13 h-screen fixed right-0 top-0 overflow-y-auto z-[200] flex flex-col font-sans">
      <div className="flex items-center gap-3 p-[18px] border-b border-[#789b64]/13">
        <div className="h-10 w-10 bg-gradient-to-br from-[#c9a84c] to-[#a07c2a] rounded-xl flex items-center justify-center text-xl shadow-md">
          🌿
        </div>
        <div>
          <h1 className="text-[17px] font-bold text-[#f5f0e0] leading-tight">{settings.sitename || 'ترياق'}</h1>
          <p className="text-[10px] text-[#5a7050] font-semibold uppercase tracking-wider mt-0.5">لوحة التحكم الفاخرة</p>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {sections.map((secName) => {
          const items = navItems.filter(
            (item) => item.section === secName && (item.visible ?? true)
          );
          if (items.length === 0) return null;

          return (
            <div key={secName} className="mb-4">
              <span className="block text-[9px] uppercase tracking-widest text-[#5a7050] px-[18px] py-1 font-bold">
                {secName}
              </span>
              <div className="mt-1 flex flex-col gap-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id as PageName)}
                      className={`flex items-center gap-3 px-[18px] py-2.5 cursor-pointer text-right transition-all duration-200 border-r-3 ${
                        isActive
                          ? 'bg-[#c9a84c]/10 border-[#c9a84c] text-[#c9a84c]'
                          : 'border-transparent text-[#8fa87a] hover:bg-[#789b64]/7 hover:text-[#dde8c8]'
                      }`}
                    >
                      <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-[#c9a84c]' : 'text-[#8fa87a]'}`} />
                      <span className="text-[13.5px] font-medium">{item.label}</span>
                      
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="mr-auto bg-[#c9a84c] text-[#26321c] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#789b64]/13 mt-auto">
        <a
          href="https://test2-rouge-eight.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 p-2.5 bg-[#283317] hover:border-[#c9a84c] text-[#8fa87a] hover:text-[#c9a84c] border border-[#789b64]/13 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>عرض الموقع الإلكتروني</span>
          <span className="mr-auto text-[10px]">↗</span>
        </a>
      </div>
    </aside>
  );
}
