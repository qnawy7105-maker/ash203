/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Testimonial } from '../types';
import { Star, MessageSquarePlus, Edit, Trash2, X, User } from 'lucide-react';

export default function TestimonialsPage() {
  const { db, addTestimonial, updateTestimonial, deleteTestimonial, showToast } = useApp();
  const { testimonials, products } = db;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestIdx, setEditingTestIdx] = useState<number | null>(null);

  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    stars: 5,
    text: '',
    prod: ''
  });

  const openAddModal = () => {
    setEditingTestIdx(null);
    setFormData({
      name: '',
      role: '',
      stars: 5,
      text: '',
      prod: products.length > 0 ? products[0].name : ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (t: Testimonial) => {
    setEditingTestIdx(t.id);
    setFormData({
      name: t.name,
      role: t.role,
      stars: t.stars,
      text: t.text,
      prod: t.prod || ''
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'stars' ? Number(value) : value
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.text.trim()) {
      showToast('يرجى أولاً كتابة اسم العميل ونص التقييم المطلوبين', 'err');
      return;
    }

    if (editingTestIdx !== null) {
      updateTestimonial(editingTestIdx, formData);
    } else {
      addTestimonial(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center bg-[#1f2815] border border-[#789b64]/13 p-4 rounded-xl">
        <p className="text-xs text-[#8fa87a]">موافقات ومراجعات التقييمات وآراء العملاء المنشورة أسفل صفحات الموقع.</p>
        <button
          onClick={openAddModal}
          className="bg-[#c9a84c] text-[#26321c] text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 hover:bg-[#a07c2a] transition-all cursor-pointer shadow-sm shrink-0"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>إضافة تقييم</span>
        </button>
      </div>

      {/* Grid of Testimonials */}
      {testimonials.length === 0 ? (
        <div className="text-center py-16 bg-[#1f2815] border border-[#789b64]/13 rounded-2xl flex flex-col items-center justify-center">
          <span className="text-5xl opacity-40 mb-3">⭐</span>
          <p className="text-sm text-[#8fa87a]">لا توجد آراء مسجلة حتى اللحظة</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4 hover:border-[#789b64]/30 hover:translate-y-[-1px] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-[#283317] border border-[#789b64]/13 rounded-xl flex items-center justify-center text-sm font-bold text-[#dde8c8]">
                    <User className="h-5 w-5 text-[#8fa87a]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#dde8c8] text-sm leading-tight">{t.name}</h4>
                    <p className="text-[11px] text-[#8fa87a] mt-0.5">
                      {t.role} {t.prod && ` · تم استخدام الخلطة: ${t.prod}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-[#283317]/50 p-1 rounded-lg">
                  <button
                    onClick={() => openEditModal(t)}
                    className="p-1 hover:bg-[#1f2815] hover:border-[#789b64]/13 rounded text-[#8fa87a] hover:text-[#c9a84c]"
                    title="تعديل التقييم"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`حذف تقييم العميل "${t.name}"؟`)) {
                        deleteTestimonial(t.id);
                      }
                    }}
                    className="p-1 hover:bg-rose-500/10 rounded text-[#8fa87a] hover:text-red-400"
                    title="حذف التقييم"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-rose-450" />
                  </button>
                </div>
              </div>

              {/* Stars display */}
              <div className="flex items-center gap-0.5 text-[#c9a84c]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < t.stars ? 'fill-[#c9a84c]' : 'text-[#789b64]/30'}`}
                  />
                ))}
              </div>

              <blockquote className="text-xs text-[#8fa87a] leading-relaxed italic">
                "{t.text}"
              </blockquote>
            </div>
          ))}
        </div>
      )}

      {/* Testimonial Dialog Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[500] flex items-center justify-center p-4">
          <div className="bg-[#1f2815] border border-[#789b64]/22 rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 border-b border-[#789b64]/13 flex justify-between items-center bg-[#283317]/20">
              <h3 className="text-[15px] font-bold text-[#dde8c8]">
                {editingTestIdx !== null ? 'تعديل تقييم العميل' : 'إضافة مراجعة عميل جديدة'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="h-8 w-8 bg-[#283317] hover:border-[#c9a84c]/50 text-[#8fa87a] hover:text-[#c9a84c] rounded-lg border border-[#789b64]/13 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form list body */}
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الاسم الكامل *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="سارة العتيبي"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الوظيفة أو السن</label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder="رائدة أعمال، طالبة..."
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">التقييم بالنجوم</label>
                  <select
                    name="stars"
                    value={formData.stars}
                    onChange={handleInputChange}
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  >
                    <option value="5">★★★★★ ممتاز كامل</option>
                    <option value="4">★★★★☆ جيد جداً</option>
                    <option value="3">★★★☆☆ مقبول</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الخلطة العشبية المجربة</label>
                  <select
                    name="prod"
                    value={formData.prod}
                    onChange={handleInputChange}
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  >
                    <option value="">لا يوجد تحديد</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">التعقيب ومراجعة العميل الحرة *</label>
                <textarea
                  name="text"
                  required
                  value={formData.text}
                  onChange={handleInputChange}
                  placeholder="اكتب التقييم والتعليق هنا بجمالية وتفصيل..."
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[90px] resize-y leading-relaxed"
                />
              </div>

              {/* Actions footer */}
              <div className="pt-4 border-t border-[#789b64]/13 flex justify-end gap-3 bg-[#283317]/5 -mx-6 -mb-6 p-5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-[#283317] border border-[#789b64]/13 text-xs font-bold text-[#8fa87a] hover:text-[#dde8c8] rounded-lg cursor-pointer hover:bg-[#34421f] transition-all"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#c9a84c] hover:bg-[#a07c2a] text-[#26321c] text-xs font-bold rounded-lg cursor-pointer hover:shadow-md transition-all"
                >
                  💾 حفظ التقييم
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
