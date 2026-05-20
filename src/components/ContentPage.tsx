/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Save, Sparkles, Loader2, Home, BookOpen, BarChart2, CheckSquare, MessageSquare } from 'lucide-react';
import { generateContent } from '../services/ai';

export default function ContentPage() {
  const { db, updateContent, showToast } = useApp();
  const { content } = db;

  const [formData, setFormData] = useState(() => ({ ...content }));
  const [isHeroGenerating, setIsHeroGenerating] = useState(false);
  const [isAboutGenerating, setIsAboutGenerating] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateContent(formData);
  };

  const handleAiGenerateHero = async () => {
    setIsHeroGenerating(true);
    try {
      const prompt = `اكتب وصفاً إبداعياً وجذاباً من ثلاثة أسطر باللغة العربية الفصحى لافتتاحية (Hero) موقع خلطات عشبية فاخرة اسمه "ترياق". يجب أن يبث الوصف الشعور بالهدوء والسكينة الطبيعية العضوية وعمق النقاء، بأسلوب يعبر عن الرفاهية والشفاء الطبيعي. لا تضع أي عناوين جانبية.`;
      const result = await generateContent(prompt);
      setFormData((prev) => ({ ...prev, heroDesc: result }));
      showToast('تم صياغة وصف افتتاحية الموقع بنجاح ✨');
    } catch (e) {
      showToast('خطأ أثناء صياغة النص بالذكاء الاصطناعي', 'err');
    } finally {
      setIsHeroGenerating(false);
    }
  };

  const handleAiGenerateAbout = async () => {
    setIsAboutGenerating(true);
    try {
      const prompt = `اكتب نصاً سردياً ملحماً (4-5 جمل) باللغة العربية لقسم "قصتنا" في منصة ترياق للخلطات العشبية الطبيعية الفاخرة. يجب أن يتكلم النص عن كيف يهدف ترياق لإعادة تعريف العلاقة بين الإنسان والطبيعة وحكمة التداوي بالأرض، والشغف بتوليف شاي راقٍ ممتد الحكمة من المخطوطات القديمة بلمسة علمية متوازنة.`;
      const result = await generateContent(prompt);
      setFormData((prev) => ({ ...prev, aboutText: result }));
      showToast('تم صياغة قصة العلامة التجارية بالكامل ✨');
    } catch (e) {
      showToast('خطأ أثناء صياغة نص قصتكم بالذكاء الاصطناعي', 'err');
    } finally {
      setIsAboutGenerating(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center bg-[#1f2815] border border-[#789b64]/13 p-4.5 rounded-xl">
        <p className="text-xs text-[#8fa87a]">
          قم بإعادة تحرير وصياغة كافة نصوص، شعارات، وعناوين أقسام المتجر الخارجي لجذب المتصفحين والعملاء.
        </p>
        <button
          onClick={handleSave}
          className="bg-[#27ae60] hover:bg-[#218c4e] text-white text-xs font-bold px-5 py-2.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
        >
          <Save className="h-4 w-4" />
          <span>حفظ التغييرات الكلي</span>
        </button>
      </div>

      {/* Hero Section Card */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#789b64]/13 pb-3">
          <h3 className="text-[14px] font-bold text-[#dde8c8] flex items-center gap-2">
            <Home className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>قسم الواجهة الرئيسية الافتتاحية (Hero)</span>
          </h3>
          <button
            onClick={handleAiGenerateHero}
            disabled={isHeroGenerating}
            className="px-3 py-1.5 text-[11px] bg-[#c9a84c]/10 text-[#c9a84c] border border-[#c9a84c]/30 hover:bg-[#c9a84c]/20 rounded-lg font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {isHeroGenerating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
                <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>تحسين بالذكاء الاصطناعي ✨</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">العنوان العريض الأساسي</label>
            <input
              type="text"
              name="heroTitle"
              value={formData.heroTitle}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">العنوان العريض الفرعي الصغير</label>
            <input
              type="text"
              name="heroSub"
              value={formData.heroSub}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">مقدمة المبيعات والوصف التعريفي</label>
          <textarea
            name="heroDesc"
            value={formData.heroDesc}
            onChange={handleInputChange}
            className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[90px] resize-y leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">نص زر مستشار الاختبار التفاعلي</label>
            <input
              type="text"
              name="heroBtn1"
              value={formData.heroBtn1}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">نص زر تصفح متجر المنتجات</label>
            <input
              type="text"
              name="heroBtn2"
              value={formData.heroBtn2}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>
        </div>
      </div>

      {/* About Us section */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#789b64]/13 pb-3">
          <h3 className="text-[14px] font-bold text-[#dde8c8] flex items-center gap-2">
            <BookOpen className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>قسم سرد قصة نشأة ترياق (قصتنا)</span>
          </h3>
          <button
            onClick={handleAiGenerateAbout}
            disabled={isAboutGenerating}
            className="px-3 py-1.5 text-[11px] bg-[#c9a84c]/10 text-[#c9a84c] border border-[#c9a84c]/30 hover:bg-[#c9a84c]/20 rounded-lg font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {isAboutGenerating ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
                <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>صياغة عاطفية بالذكاء الاصطناعي ✨</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">عنوان قسم القصة الرئيسي</label>
            <input
              type="text"
              name="aboutTitle"
              value={formData.aboutTitle}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">سنة التأسيس المدونة</label>
            <input
              type="text"
              name="aboutYear"
              value={formData.aboutYear}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] text-center"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">السرد التفصيلي للقصة والشغف</label>
          <textarea
            name="aboutText"
            value={formData.aboutText}
            onChange={handleInputChange}
            className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[110px] resize-y leading-relaxed"
          />
        </div>
      </div>

      {/* Dynamic ribbon statistics marquee */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <h3 className="text-[14px] font-bold text-[#dde8c8] border-b border-[#789b64]/13 pb-3 flex items-center gap-2">
          <BarChart2 className="h-4.5 w-4.5 text-[#c9a84c]" />
          <span>إحصائيات الشريط المتحرك والدعائي الماركي (Marquee Statistics)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">إحصائية التميز الأولى</label>
            <input
              type="text"
              name="stat1"
              value={formData.stat1}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">إحصائية التميز الثانية</label>
            <input
              type="text"
              name="stat2"
              value={formData.stat2}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">إحصائية التميز الثالثة</label>
            <input
              type="text"
              name="stat3"
              value={formData.stat3}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">إحصائية الشحن والتمكين الرابعة</label>
            <input
              type="text"
              name="stat4"
              value={formData.stat4}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">جملة عدد أصناف الخلطات الحصرية</label>
            <input
              type="text"
              name="blendsCount"
              value={formData.blendsCount}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] text-center font-bold"
            />
          </div>
        </div>
      </div>

      {/* Bento benefits grids */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <h3 className="text-[14px] font-bold text-[#dde8c8] border-b border-[#789b64]/13 pb-3 flex items-center gap-2">
          <CheckSquare className="h-4.5 w-4.5 text-[#c9a84c]" />
          <span>قسم المميزات والخصائص الثلاثية (Bento)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3 bg-[#283317]/25 p-4 rounded-xl border border-[#789b64]/5">
            <span className="text-xs bg-[#c9a84c]/10 text-[#c9a84c] font-black px-2 py-0.5 rounded-md pr-1">الميزة الأولى 1</span>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-[#8fa87a] font-bold uppercase">العنوان العريض</label>
              <input
                type="text"
                name="ben1Title"
                value={formData.ben1Title}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-[#8fa87a] font-bold uppercase">الوصف والملخص</label>
              <textarea
                name="ben1Desc"
                value={formData.ben1Desc}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none leading-relaxed min-height-[50px] resize-y"
              />
            </div>
          </div>

          <div className="space-y-3 bg-[#283317]/25 p-4 rounded-xl border border-[#789b64]/5">
            <span className="text-xs bg-[#c9a84c]/10 text-[#c9a84c] font-black px-2 py-0.5 rounded-md pr-1">الميزة الثانية 2</span>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-[#8fa87a] font-bold uppercase">العنوان العريض</label>
              <input
                type="text"
                name="ben2Title"
                value={formData.ben2Title}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-[#8fa87a] font-bold uppercase">الوصف والملخص</label>
              <textarea
                name="ben2Desc"
                value={formData.ben2Desc}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none leading-relaxed min-height-[50px] resize-y"
              />
            </div>
          </div>

          <div className="space-y-3 bg-[#283317]/25 p-4 rounded-xl border border-[#789b64]/5">
            <span className="text-xs bg-[#c9a84c]/10 text-[#c9a84c] font-black px-2 py-0.5 rounded-md pr-1">الميزة الثالثة 3</span>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-[#8fa87a] font-bold uppercase">العنوان العريض</label>
              <input
                type="text"
                name="ben3Title"
                value={formData.ben3Title}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-[#8fa87a] font-bold uppercase">الوصف والملخص</label>
              <textarea
                name="ben3Desc"
                value={formData.ben3Desc}
                onChange={handleInputChange}
                className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none leading-relaxed min-height-[50px] resize-y"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action CTA block */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <h3 className="text-[14px] font-bold text-[#dde8c8] border-b border-[#789b64]/13 pb-3 flex items-center gap-2">
          <MessageSquare className="h-4.5 w-4.5 text-[#c9a84c]" />
          <span>قسم الدعوة للعمل بنهاية الفوتر (Call To Action - CTA)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">العنوان العريض لإنهاء التصفح</label>
            <input
              type="text"
              name="ctaTitle"
              value={formData.ctaTitle}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">نص الزر الختامي للاختبار الموجه</label>
            <input
              type="text"
              name="ctaBtn"
              value={formData.ctaBtn}
              onChange={handleInputChange}
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">الوصف التشويقي أسفل عنوان الفوتر</label>
          <input
            type="text"
            name="ctaDesc"
            value={formData.ctaDesc}
            onChange={handleInputChange}
            className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
