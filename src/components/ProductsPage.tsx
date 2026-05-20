/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { Search, Plus, Sparkles, Edit, Trash2, Eye, EyeOff, X, Loader2 } from 'lucide-react';
import { generateContent } from '../services/ai';

export default function ProductsPage() {
  const { db, addProduct, updateProduct, deleteProduct, showToast } = useApp();
  const { products } = db;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  
  // Modal control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProd, setEditingProd] = useState<Product | null>(null);
  
  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    cat: 'نوم وراحة',
    price: 89,
    stock: 120,
    desc: '',
    ingredients: '',
    benefits: '',
    img: '',
    status: 'active' as Product['status'],
    emoji: '🌿',
    weight: '50'
  });

  const [isGenerating, setIsGenerating] = useState(false);

  const categories = ['نوم وراحة', 'تركيز وطاقة', 'مناعة وصحة', 'هضم وتوازن', 'أخرى'];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = !selectedCat || p.cat === selectedCat;
    return matchesSearch && matchesCat;
  });

  const openAddModal = () => {
    setEditingProd(null);
    setFormData({
      name: '',
      cat: 'نوم وراحة',
      price: 89,
      stock: 100,
      desc: '',
      ingredients: '',
      benefits: '',
      img: '',
      status: 'active',
      emoji: '🌿',
      weight: '50'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProd(p);
    setFormData({
      name: p.name,
      cat: p.cat,
      price: p.price,
      stock: p.stock,
      desc: p.desc || '',
      ingredients: p.ingredients || '',
      benefits: p.benefits || '',
      img: p.img || '',
      status: p.status,
      emoji: p.emoji || '🌿',
      weight: p.weight || '50'
    });
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value,
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('يرجى أولاً إدخال اسم الخلطة العشبية', 'err');
      return;
    }

    if (editingProd) {
      updateProduct(editingProd.id, formData);
    } else {
      addProduct(formData);
    }
    setIsModalOpen(false);
  };

  const handleAiGenerateDesc = async () => {
    if (!formData.name.trim()) {
      showToast('يرجى تحديد اسم الخلطة أولاً لتوليد وصف عشبى ملائم لها', 'err');
      return;
    }

    setIsGenerating(true);
    try {
      const prompt = `اكتب وصفاً تسويقياً جذاباً ومستحضراً باللغة العربية لشاي عشبي فاخر اسمه "${formData.name}" من فئة "${formData.cat}". المكونات المقترحة هي: "${formData.ingredients || 'أعشاب طبيعية نقية'}". الوصف يجب أن يكون عذب وموحي ورفيع المستوى في جملتين أو ثلاث جمل تليق بعلامة ترياق. لا تضع أي عناوين جانبية.`;
      const result = await generateContent(prompt);
      setFormData((prev) => ({ ...prev, desc: result }));
      showToast('تم صياغة الوصف بالذكاء الاصطناعي بنجاح ✨');
    } catch (e) {
      showToast('عذراً، فشلت عملية صياغة الوصف عبر الذكاء الاصطناعي', 'err');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Top Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#1f2815] border border-[#789b64]/13 p-4 rounded-xl shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute right-3 top-2.5 h-4.5 w-4.5 text-[#8fa87a] pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="البحث عن منتج أو خلطة معينة..."
            className="w-full bg-[#283317] border border-[#789b64]/13 rounded-lg py-2 pl-4 pr-10 text-[13.5px] text-[#dde8c8] placeholder-[#5a7050] focus:outline-none focus:border-[#c9a84c] transition-colors"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="bg-[#283317] border border-[#789b64]/13 text-[#dde8c8] text-xs font-semibold py-2.5 px-3.5 rounded-lg focus:outline-none focus:border-[#c9a84c]"
          >
            <option value="">كل فئات الأعشاب</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <button
            onClick={openAddModal}
            className="bg-[#c9a84c] text-[#26321c] text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 hover:bg-[#a07c2a] transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة منتج</span>
          </button>
        </div>
      </div>

      {/* Grid of Products */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-[#1f2815] border border-[#789b64]/13 rounded-2xl flex flex-col items-center justify-center">
          <span className="text-5xl opacity-40 mb-4">🌿</span>
          <p className="text-sm text-[#8fa87a]">لا توجد خلطات عشبية تطابق طوق بحثك</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-[#1f2815] border border-[#789b64]/13 rounded-2xl overflow-hidden shadow-sm hover:translate-y-[-2px] hover:border-[#789b64]/30 transition-all duration-200 flex flex-col"
            >
              {/* Image box */}
              <div className="h-36 bg-[#283317] flex items-center justify-center relative overflow-hidden shrink-0 border-b border-[#789b64]/13">
                {p.img ? (
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[52px]">{p.emoji || '🌿'}</span>
                )}
                <span className="absolute top-2 left-2 bg-black/40 text-[10px] text-zinc-300 font-bold px-2 py-0.5 rounded-md backdrop-blur-sm" dir="ltr">
                  W: {p.weight || '50'}g
                </span>
              </div>

              {/* Body */}
              <div className="p-4.5 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <h4 className="font-bold text-[#dde8c8] text-sm break-all">{p.name}</h4>
                  <span className="font-bold text-[#c9a84c] text-[15px] shrink-0 font-sans">{p.price} ريال</span>
                </div>
                
                <p className="text-[11px] text-[#8fa87a] mb-2.5">
                  {p.cat} · <span className="text-[#5a7050] font-semibold">{p.stock > 0 ? `${p.stock} في المخزون` : 'نفذ المخزون'}</span>
                </p>

                <p className="text-xs text-[#5a7050] line-clamp-2 leading-relaxed mb-4 flex-1">
                  {p.desc || 'لا يوجد وصف مضاف حتى الآن لخلطة الشاي العشبية الفخمة هذه.'}
                </p>

                <div className="flex items-center justify-between pt-3.5 border-t border-[#789b64]/13 mt-auto">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    p.status === 'active' 
                      ? 'bg-emerald-500/15 text-emerald-400' 
                      : p.status === 'draft' 
                        ? 'bg-zinc-500/15 text-zinc-400' 
                        : 'bg-rose-500/15 text-rose-400'
                  }`}>
                    {p.status === 'active' ? 'نشط' : p.status === 'draft' ? 'مسودة' : 'غير متوفر'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(p)}
                      className="p-1.5 hover:bg-[#283317] rounded-lg border border-transparent hover:border-[#789b64]/13 text-[#8fa87a] hover:text-[#c9a84c] transition-colors cursor-pointer"
                      title="تعديل المنتج"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`هل أنت متأكد من رغبتك في حذف خلطة "${p.name}"؟`)) {
                          deleteProduct(p.id);
                        }
                      }}
                      className="p-1.5 hover:bg-rose-500/10 rounded-lg border border-transparent hover:border-rose-500/30 text-[#8fa87a] hover:text-rose-400 transition-colors cursor-pointer"
                      title="حذف المنتج"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => updateProduct(p.id, { status: p.status === 'active' ? 'draft' : 'active' })}
                      className="p-1.5 hover:bg-[#283317] rounded-lg border border-transparent hover:border-[#789b64]/13 text-[#8fa87a] hover:text-[#dde8c8] transition-colors cursor-pointer"
                      title={p.status === 'active' ? 'تعطيل وعرض كمسودة' : 'نشط وتفعيل بالموقع'}
                    >
                      {p.status === 'active' ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Large React Modal for Product Creation/Editing */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[500] flex items-center justify-center p-4">
          <div className="bg-[#1f2815] border border-[#789b64]/22 rounded-2xl w-full max-w-2xl max-h-[88vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200">
            {/* Modal Head */}
            <div className="p-5 border-b border-[#789b64]/13 flex justify-between items-center bg-[#283317]/20">
              <h3 className="text-[16px] font-bold text-[#dde8c8]">
                {editingProd ? `تغيير وتعديل تفاصيل الخلطة: ${editingProd.name}` : 'إضافة خلطة عشبية فاخرة جديدة'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="h-8 w-8 bg-[#283317] hover:border-[#c9a84c]/50 text-[#8fa87a] hover:text-[#c9a84c] rounded-lg border border-[#789b64]/13 flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Modal Scrollable Form Body */}
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">اسم الخلطة العشبية *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="مثال: خلطة نسيم الجبل العطرية"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الفئة الوظيفية للشاي *</label>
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">السعر للمستهلك (ريال) *</label>
                  <input
                    type="number"
                    name="price"
                    required
                    min={1}
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="89"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الوزن الصافي للعلبة (جرام)</label>
                  <input
                    type="text"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    placeholder="50"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] text-center"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">كمية المخزون المتاحة</label>
                  <input
                    type="number"
                    name="stock"
                    min={0}
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="100"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">بطاقة التعريف والوصف التسويقي</label>
                  <button
                    type="button"
                    onClick={handleAiGenerateDesc}
                    disabled={isGenerating}
                    className="px-3 py-1 text-[11px] bg-gradient-to-r from-[#c9a84c]/15 to-[#789b64]/10 hover:from-[#c9a84c]/25 border border-[#c9a84c]/30 rounded-md text-[#c9a84c] font-bold tracking-wide flex items-center gap-1.5 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                  >
                    {isGenerating ? (
                      <Loader2 className="h-3 w-3 animate-spin text-[#c9a84c]" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    <span>صوغ تسويقي بالذكاء الاصطناعي ✨</span>
                  </button>
                </div>
                <textarea
                  name="desc"
                  value={formData.desc}
                  onChange={handleInputChange}
                  placeholder="اصنع قصة هادئة وملهمة للخلطة تثير حواس العميل وتشجعه على الاقتناء..."
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[90px] resize-y leading-relaxed"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">التركيبة والمكونات العشبية (مفصولة بفاصلة)</label>
                <input
                  type="text"
                  name="ingredients"
                  value={formData.ingredients}
                  onChange={handleInputChange}
                  placeholder="أوراق البابونج الطبيعية، شذى اللافندر، زهور اللوتس القديمة..."
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الفوائد الطبية والحسية (مفصولة بفاصلة)</label>
                <input
                  type="text"
                  name="benefits"
                  value={formData.benefits}
                  onChange={handleInputChange}
                  placeholder="تهدئة دقات القلب، تنشيط الخلايا الفكرية، استغراق بالنوم الهادئ..."
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">رابط الصورة الخارجية</label>
                  <input
                    type="url"
                    name="img"
                    value={formData.img}
                    onChange={handleInputChange}
                    placeholder="https://example.com/tea-cup.png"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] text-left"
                    dir="ltr"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الرمز التعبيري المصغر</label>
                  <input
                    type="text"
                    name="emoji"
                    value={formData.emoji}
                    onChange={handleInputChange}
                    placeholder="🌿"
                    className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] text-center"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">حالة النشر والعرض بالمتجر</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
                >
                  <option value="active">نشط و معروض للجمهور</option>
                  <option value="draft">حفظ مسودة مغلقة</option>
                  <option value="out">نفدت الكمية من المخازن</option>
                </select>
              </div>

              {/* Modal footer embedded inside form */}
              <div className="pt-4 border-t border-[#789b64]/13 flex justify-end gap-3 bg-[#283317]/5 -mx-6 -mb-6 p-5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-[#283317] border border-[#789b64]/13 text-xs font-bold text-[#8fa87a] hover:text-[#dde8c8] rounded-lg cursor-pointer hover:bg-[#34421f] transition-all"
                >
                  إلغاء التعديل
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#c9a84c] hover:bg-[#a07c2a] text-[#26321c] text-xs font-bold rounded-lg cursor-pointer hover:shadow-md transition-all"
                >
                  💾 حفظ المنتج
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
