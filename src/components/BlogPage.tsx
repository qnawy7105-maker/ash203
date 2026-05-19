/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BlogPost } from '../types';
import { Search, Plus, Sparkles, Edit, Trash2, Globe, FileClock, X, Loader2, BookOpen } from 'lucide-react';
import { generateContent } from '../services/ai';

export default function BlogPage() {
  const { db, addBlogPost, updateBlogPost, deleteBlogPost, showToast } = useApp();
  const { blog } = db;

  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    title: '',
    cat: 'صحة وعافية',
    time: '5 دقائق',
    excerpt: '',
    content: '',
    img: '',
    status: 'published' as BlogPost['status']
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const categories = ['صحة وعافية', 'الأعشاب والطبيعة', 'نصائح ووصفات', 'أبحاث علمية'];

  const filteredBlog = blog.filter((b) => {
    return b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
           b.cat.toLowerCase().includes(searchTerm.toLowerCase()) || 
           (b.excerpt && b.excerpt.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const openAddModal = () => {
    setEditingPost(null);
    setFormData({
      title: '',
      cat: 'صحة وعافية',
      time: '5 دقائق',
      excerpt: '',
      content: '',
      img: '',
      status: 'published'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (b: BlogPost) => {
    setEditingPost(b);
    setFormData({
      title: b.title,
      cat: b.cat,
      time: b.time,
      excerpt: b.excerpt || '',
      content: b.content || '',
      img: b.img || '',
      status: b.status
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showToast('يرجى تحديد عنوان المقالة أولاً', 'err');
      return;
    }

    if (editingPost) {
      updateBlogPost(editingPost.id, formData);
    } else {
      addBlogPost(formData);
    }
    setIsModalOpen(false);
  };

  const handleAiGenerateExcerpt = async () => {
    if (!formData.title.trim()) {
      showToast('يرجى كتابة عنوان المقالة أولاً لتوليد ملخص مناسب بالذكاء الاصطناعي', 'err');
      return;
    }

    setIsGenerating(true);
    try {
      const prompt = `اكتب ملخصاً قصيراً مشوقاً وعذباً باللغة العربية لمقالة عشبية تثقيفية بعنوان: "${formData.title}" من فئة "${formData.cat}". الملخص يجب أن يتراوح طوله من سطرين إلى ثلاثة أسطر، يجذب القراء ويحثهم على المتابعة والتدبر في طبيعتهم وصحتهم العضوية.`;
      const result = await generateContent(prompt);
      setFormData((prev) => ({ ...prev, excerpt: result }));
      showToast('تم صياغة ملخص المقالة بالكامل ✨');
    } catch (e) {
      showToast('عذراً، فشلت عملية صياغة الملخص التلقائي', 'err');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#1f2815] border border-[#789b64]/13 p-4 rounded-xl shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute right-3 top-2.5 h-4.5 w-4.5 text-[#8fa87a] pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="البحث ضمن مقالات ودراسات المدونة..."
            className="w-full bg-[#283317] border border-[#789b64]/13 rounded-lg py-2 pl-4 pr-10 text-[13.5px] text-[#dde8c8] placeholder-[#5a7050] focus:outline-none focus:border-[#c9a84c] transition-colors"
          />
        </div>

        <button
          onClick={openAddModal}
          className="bg-[#c9a84c] text-[#26321c] text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 hover:bg-[#a07c2a] transition-all cursor-pointer shadow-sm shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>مقالة جديدة</span>
        </button>
      </div>

      {/* Blog list card */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 rounded-2xl p-5 shadow-sm">
        {filteredBlog.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center justify-center">
            <BookOpen className="h-12 w-12 text-[#dde8c8] opacity-30 mb-3" />
            <p className="text-sm text-[#8fa87a]">لا توجد مقالات تنطبق معها شروط الفرز والبحث</p>
          </div>
        ) : (
          <div className="divide-y divide-[#789b64]/13">
            {filteredBlog.map((b, bIdx) => (
              <div
                key={b.id}
                className={`flex flex-col md:flex-row gap-5 items-start py-5 first:pt-0 last:pb-0`}
              >
                {/* Thumbnail */}
                <div className="h-20 w-full md:w-28 bg-[#283317] rounded-xl border border-[#789b64]/13 flex items-center justify-center text-3xl font-sans shrink-0 overflow-hidden">
                  {b.img ? (
                    <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
                  ) : (
                    <span>{['📰', '🌿', '🍵', '🧪', '🌱'][bIdx % 5]}</span>
                  )}
                </div>

                {/* Info and text */}
                <div className="flex-1 space-y-1.5 w-full">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8fa87a] font-medium">
                    <span className="text-[#c9a84c] bg-[#c9a84c]/10 px-2 py-0.5 rounded-md font-bold">{b.cat}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">⏱️ {b.time}</span>
                    <span>·</span>
                    <span>📅 {b.date || '٢٠٢٤-٠١-٠١'}</span>
                  </div>

                  <h4 className="text-[15px] font-bold text-[#dde8c8] tracking-tight">{b.title}</h4>
                  
                  <p className="text-xs text-[#5a7050] leading-relaxed line-clamp-2">
                    {b.excerpt || 'لا يوجد ملخص مضاف حتى الآن لهذه التدوينة العشبية.'}
                  </p>

                  <div className="flex flex-wrap items-center justify-between pt-3 gap-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wide ${
                      b.status === 'published' 
                        ? 'bg-emerald-500/15 text-emerald-400' 
                        : 'bg-zinc-500/15 text-zinc-400'
                    }`}>
                      {b.status === 'published' ? 'منشورة بالموقع' : 'مسودة مغلقة'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(b)}
                        className="bg-[#283317] border border-[#789b64]/13 hover:border-[#c9a84c] text-xs font-bold text-[#8fa87a] hover:text-[#c9a84c] px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                      >
                        <Edit className="h-3.5 w-3.5" />
                        <span>تعديل</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`هل أنت متأكد من حذف مقالة "${b.title}" نهائياً من أرشيف ترياق؟`)) {
                            deleteBlogPost(b.id);
                          }
                        }}
                        className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-450 rounded-lg transition-colors cursor-pointer"
                        title="حذف المقالة"
                      >
                        <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                      </button>

                      <button
                        onClick={() => updateBlogPost(b.id, { status: b.status === 'published' ? 'draft' : 'published' })}
                        className="bg-[#283317] border border-[#789b64]/13 hover:border-[#dde8c8] text-xs font-semibold text-[#8fa87a] hover:text-[#dde8c8] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        {b.status === 'published' ? 'إخفاء' : 'نشر بالموقع'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dialog overlay for Blog Create/Update */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[500] flex items-center justify-center p-4">
          <div className="bg-[#1f2815] border border-[#789b64]/22 rounded-2xl w-full max-w-xl max-h-[88vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-5 border-b border-[#789b64]/13 flex justify-between items-center bg-[#283317]/20">
              <h3 className="text-[16px] font-bold text-[#dde8c8]">
                {editingPost ? 'تغيير وتحرير محتوى المقال' : 'نشر مقال/دراسة عشبية جديدة'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="h-8 w-8 bg-[#283317] hover:border-[#c9a84c]/50 text-[#8fa87a] hover:text-[#c9a84c] rounded-lg border border-[#789b64]/13 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Scrollable Form */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">عنوان التدوينة/الدراسة الطبية *</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="مثال: كيف تحسن جودة دقات قلبك عبر شاي توازن"
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">تصنيف المقال</label>
                  <select
                    name="cat"
                    value={formData.cat}
                    onChange={handleInputChange}
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">المدة التقريبية للقراءة</label>
                  <input
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    placeholder="5 دقائق"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الملخص المشوق للمقالة</label>
                  <button
                    type="button"
                    onClick={handleAiGenerateExcerpt}
                    disabled={isGenerating}
                    className="px-3 py-1 text-[11px] bg-gradient-to-r from-[#c9a84c]/15 to-[#789b64]/10 hover:from-[#c9a84c]/25 border border-[#c9a84c]/30 rounded-md text-[#c9a84c] font-bold tracking-wide flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                  >
                    {isGenerating ? (
                      <Loader2 className="h-3 w-3 animate-spin text-[#c9a84c]" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    <span>تلخيص تلقائي بالذكاء الاصطناعي ✨</span>
                  </button>
                </div>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  placeholder="ملخص قصير يشجع ويعطي نكهة تفصيلية للعنوان..."
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[70px] resize-y leading-relaxed"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">المحتوى النصي الكامل والمقالات العلمية</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="اكتب بجمالية وتفصيل علمي كامل هنا، واجعل من ترياق تجربة حسية وثقافية مستدامة..."
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[150px] resize-y leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">رابط الغلاف الخارجي للمجلة</label>
                  <input
                    type="url"
                    name="img"
                    value={formData.img}
                    onChange={handleInputChange}
                    placeholder="https://example.com/blog-cover.jpg"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] text-left"
                    dir="ltr"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">حالة النشر والوظيفة</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  >
                    <option value="published">منشورة ومتاحة على الموقع فوراً</option>
                    <option value="draft">تثبيت كمسودة للتأليف اللاحق</option>
                  </select>
                </div>
              </div>

              {/* Footer inside dialog form */}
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
                  💾 نشر المقالة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
