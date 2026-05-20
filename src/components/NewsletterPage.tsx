/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Search, Sparkles, Loader2, Send, Eye, Trash2, PlusCircle, Users, Bell } from 'lucide-react';
import { generateNewsletter } from '../services/ai';

export default function NewsletterPage() {
  const { db, addSubscriber, deleteSubscriber, showToast } = useApp();
  const { subscribers } = db;

  // Manual Add Form fields
  const [newSub, setNewSub] = useState({ name: '', email: '' });

  // Campaign fields
  const [campaign, setCampaign] = useState({ subject: '', body: '' });
  const [isComposing, setIsComposing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Newsletter preview modal
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleManualAddSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSub.name.trim() || !newSub.email.trim()) {
      showToast('يرجى كتابة الاسم وعنوان البريد الإلكتروني معاً لتسجيل مشترك جديد', 'err');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newSub.email.trim())) {
      showToast('يرجى كتابة بريد إلكتروني صحيح وصالح للاستخدام', 'err');
      return;
    }

    const success = addSubscriber(newSub.name, newSub.email);
    if (success) {
      setNewSub({ name: '', email: '' });
    }
  };

  const handleAiCompose = async () => {
    setIsComposing(true);
    try {
      const result = await generateNewsletter();
      setCampaign({
        subject: result.subject,
        body: result.body
      });
      showToast('تم صياغة النشرة التسويقية بالكامل عبر الذكاء الاصطناعي ✨');
    } catch (e) {
      showToast('عذراً، فشلت صياغة حملة البريد بالتوليد العشبي التلقائي', 'err');
    } finally {
      setIsComposing(false);
    }
  };

  const handleSendToAll = () => {
    if (!campaign.subject.trim() || !campaign.body.trim()) {
      showToast('يرجى تحديد تفاصيل الموضوع والنص للحملة قبل إطلاقها', 'err');
      return;
    }
    if (subscribers.length === 0) {
      showToast('عذراً، لا يوجد مشتركون حاليون مسجلون لإرسال النشرة إليهم', 'err');
      return;
    }
    showToast(`تم إرسال النشرة بنجاح إلى كافة المشتركين (${subscribers.length} بريد) 🚀`);
  };

  const filteredSubs = subscribers.filter((s) => {
    return s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           s.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Overview Metrics Cards & Add Manual Sub form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Metric display box */}
        <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[14px] font-bold text-[#dde8c8] flex items-center gap-1.5">
              <Users className="h-4.5 w-4.5 text-[#c9a84c]" />
              <span>إحصائيات وقائمة النشرة الإنجليزية والعربية</span>
            </h3>
            <span className="bg-[#c9a84c]/10 text-[#c9a84c] text-[10px] font-black px-2.5 py-1 rounded-md">جدول حركي</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#283317]/50 rounded-xl p-4.5 text-center border border-[#789b64]/5">
              <span className="text-2xl font-black text-[#c9a84c] block">{subscribers.length}</span>
              <span className="text-[11px] text-[#8fa87a] mt-1.5 block">المشتركين الفعليين بالقائمة</span>
            </div>

            <div className="bg-[#283317]/50 rounded-xl p-4.5 text-center border border-[#789b64]/5">
              <span className="text-2xl font-black text-emerald-450 block text-emerald-450">+{subscribers.length}</span>
              <span className="text-[11px] text-[#8fa87a] mt-1.5 block">مشترك مضاف في هذه الجلسة</span>
            </div>
          </div>
        </div>

        {/* Manual subscriber registration card */}
        <form onSubmit={handleManualAddSub} className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl flex flex-col justify-between">
          <h3 className="text-[14px] font-bold text-[#dde8c8] mb-4 flex items-center gap-1.5">
            <PlusCircle className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>تسجيل وإدخال مشترك جديد يدوياً</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <input
              type="text"
              required
              value={newSub.name}
              onChange={(e) => setNewSub((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="اسم المشترك بالكامل..."
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />

            <input
              type="email"
              required
              value={newSub.email}
              onChange={(e) => setNewSub((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="البريد الإلكتروني: example@domain.com"
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] text-center focus:outline-none focus:border-[#c9a84c]"
              dir="ltr"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#c9a84c] text-[#26321c] text-xs font-bold py-2.5 rounded-lg hover:bg-[#a07c2a] cursor-pointer transition-all"
          >
            + تسجيل وإدراج بقاعدة البيانات
          </button>
        </form>
      </div>

      {/* Campaign Sender Panel */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-[#789b64]/13 pb-3">
          <h3 className="text-[14px] font-bold text-[#dde8c8] flex items-center gap-1.5">
            <Bell className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>تأليف وحياكة نشرة ترياق الإخبارية</span>
          </h3>

          <button
            onClick={handleAiCompose}
            disabled={isComposing}
            className="px-3.5 py-1.5 text-[11px] bg-gradient-to-r from-[#c9a84c]/15 to-[#789b64]/10 hover:from-[#c9a84c]/25 border border-[#c9a84c]/30 rounded-lg text-[#c9a84c] font-black tracking-wide flex items-center gap-1.5 cursor-pointer hover:brightness-110 duration-200"
          >
            {isComposing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
                <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>صوغ الحملة بالذكاء الاصطناعي ✨</span>
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">موضوع الرسالة الرئيسي (Subject Line)</label>
            <input
              type="text"
              value={campaign.subject}
              onChange={(e) => setCampaign((prev) => ({ ...prev, subject: e.target.value }))}
              placeholder="اكتب عنواناً يثير فضول العشاق لقراءة ترياق..."
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-[#8fa87a] uppercase tracking-wide">نص وجسم حملة البريد الإلكتروني</label>
            <textarea
              value={campaign.body}
              onChange={(e) => setCampaign((prev) => ({ ...prev, body: e.target.value }))}
              placeholder="اكتب تفاصيل حملة الخصومات أو التوعية بالأعشاب الطبية هنا..."
              className="bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] min-height-[140px] resize-y leading-relaxed"
            />
          </div>
        </div>

        <div className="flex gap-2.5 pt-2">
          <button
            onClick={handleSendToAll}
            className="bg-[#c9a84c] text-[#26321c] text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-[#a07c2a] flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
          >
            <Send className="h-4 w-4" />
            <span>إطلاق وإرسال لكافة المتابعين</span>
          </button>

          <button
            onClick={() => {
              if (!campaign.subject || !campaign.body) {
                showToast('اكتب موضوعاً وجسماً للرسالة أولاً لمعاينتها', 'err');
                return;
              }
              setIsPreviewOpen(true);
            }}
            className="bg-[#283317] border border-[#789b64]/13 hover:border-[#c9a84c] text-xs font-bold text-[#8fa87a] hover:text-[#c9a84c] px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Eye className="h-4 w-4" />
            <span>معاينة النشرة</span>
          </button>
        </div>
      </div>

      {/* Subscribers List Card */}
      <div className="bg-[#1f2815] border border-[#789b64]/13 p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          <h4 className="text-[14px] font-bold text-[#dde8c8]">قائمة وعناوين جهات اتصال المتابعين</h4>
          
          <div className="relative w-full sm:w-[220px]">
            <Search className="absolute right-3 top-2.5 h-4 w-4 text-[#8fa87a]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="البحث ضمن المشتركين..."
              className="w-full bg-[#283317] border border-[#789b64]/13 rounded-lg py-1.5 pl-3 pr-9 text-xs text-[#dde8c8] focus:outline-none placeholder-[#5a7050]"
            />
          </div>
        </div>

        {filteredSubs.length === 0 ? (
          <div className="text-center py-12 flex flex-col items-center justify-center">
            <span className="text-4xl opacity-40 mb-3">📬</span>
            <p className="text-xs text-[#8fa87a]">لا يتوافق أي مسجل مع طوق بحثك</p>
          </div>
        ) : (
          <div className="divide-y divide-[#789b64]/10 max-h-[300px] overflow-y-auto pr-1">
            {filteredSubs.map((sub, sIdx) => (
              <div key={sub.email} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-[#283317] text-[#8fa87a] text-xs font-bold rounded-lg flex items-center justify-center shrink-0">
                    ✉️
                  </div>
                  <div>
                    <p className="text-xs text-[#dde8c8] font-bold leading-tight">{sub.name}</p>
                    <p className="text-[11px] text-[#8fa87a] mt-0.5">{sub.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-[#5a7050] font-medium">سجل في: {sub.date}</span>
                  <button
                    onClick={() => deleteSubscriber(sub.email)}
                    className="p-1.5 bg-rose-500/10 hover:bg-rose-500/25 text-rose-455 hover:text-rose-400 rounded-lg transition-colors cursor-pointer"
                    title="حذف المشترك وغلق الحساب"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-rose-450" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview modal overlay */}
      {isPreviewOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[500] flex items-center justify-center p-4">
          <div className="bg-[#f5f0e0] w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200 text-[#3d4f2e] flex flex-col h-[80vh]">
            <div className="bg-[#1f2815] text-[#f5f0e0] p-4 flex justify-between items-center shrink-0">
              <span className="text-sm font-bold flex items-center gap-1.5">
                <Mail className="h-4.5 w-4.5 text-[#c9a84c]" />
                <span>معاينة النشرة الورقية المرسلة للمجتمع</span>
              </span>
              <button 
                onClick={() => setIsPreviewOpen(false)}
                className="p-1.5 hover:bg-[#283317] rounded-lg text-[#8fa87a] hover:text-[#f5f0e0] border border-transparent transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              <div className="border-b border-[#3d4f2e]/10 pb-4">
                <p className="text-xs text-[#526a3d] font-bold">الموضوع:</p>
                <h3 className="text-base font-black tracking-tight mt-1">{campaign.subject}</h3>
              </div>
              
              <div className="space-y-4 text-xs leading-relaxed max-w-lg mx-auto py-2 font-serif text-right font-medium">
                <div className="flex justify-center mb-6">
                  <span className="text-4xl">🌿</span>
                </div>
                {campaign.body.split('\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              <div className="border-t border-[#3d4f2e]/10 pt-4 text-center mt-8">
                <p className="text-[10px] text-[#526a3d] font-semibold">ترياق الشاي البديل المستدام — جميع المكونات زراعة عضوية موثقة</p>
                <p className="text-[9px] text-zinc-400 mt-1">تلقيت هذه الرسالة لكونك مسجل في مجتمع الرفاهية الطبيعة لعلامة ترياق التجارية.</p>
              </div>
            </div>

            <div className="bg-[#1f2815]/5 border-t border-black/5 p-4 flex justify-end shrink-0">
              <button
                onClick={() => setIsPreviewOpen(false)}
                className="bg-[#1f2815] text-[#f5f0e0] px-5 py-2 rounded-lg text-xs font-bold cursor-pointer"
              >
                الموافقة والعودة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
