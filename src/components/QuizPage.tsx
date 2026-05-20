/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { QuizQuestion } from '../types';
import { Plus, Trash2, CheckCircle, HelpCircle, Save, PlusCircle, XCircle } from 'lucide-react';

export default function QuizPage() {
  const { db, updateQuiz } = useApp();
  const { quiz, products } = db;

  // Local state to avoid saving on every key-stroke and allow full cancellation
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => JSON.parse(JSON.stringify(quiz)));

  const handleQuestionTextChange = (qIndex: number, text: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].q = text;
      return copy;
    });
  };

  const handleOptionTextChange = (qIndex: number, optIndex: number, val: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].opts[optIndex] = val;
      return copy;
    });
  };

  const handleOptionMappingChange = (qIndex: number, optIndex: number, val: string) => {
    setQuestions((prev) => {
      const copy = [...prev];
      if (!copy[qIndex].map) {
        copy[qIndex].map = [];
      }
      copy[qIndex].map[optIndex] = val;
      return copy;
    });
  };

  const addQuestion = () => {
    const defaultProduct = products.length > 0 ? products[0].name : '';
    const newQ: QuizQuestion = {
      id: Date.now(),
      q: 'سؤال افتراضي جديد؟',
      opts: ['الخيار الأول المتاح', 'الخيار الثاني المتاح'],
      map: [defaultProduct, defaultProduct]
    };
    setQuestions((prev) => [...prev, newQ]);
  };

  const deleteQuestion = (qId: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== qId));
  };

  const addOptionToQuestion = (qIndex: number) => {
    const defaultProduct = products.length > 0 ? products[0].name : '';
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].opts.push('خيار جديد');
      if (!copy[qIndex].map) {
        copy[qIndex].map = [];
      }
      copy[qIndex].map.push(defaultProduct);
      return copy;
    });
  };

  const removeOptionFromQuestion = (qIndex: number, optIndex: number) => {
    setQuestions((prev) => {
      const copy = [...prev];
      copy[qIndex].opts.splice(optIndex, 1);
      if (copy[qIndex].map) {
        copy[qIndex].map.splice(optIndex, 1);
      }
      return copy;
    });
  };

  const handleSaveAll = () => {
    updateQuiz(questions);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Top action header info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#1f2815] border border-[#789b64]/13 p-4.5 rounded-xl">
        <div>
          <h3 className="text-[14px] font-bold text-[#dde8c8] flex items-center gap-1.5">
            <HelpCircle className="h-4.5 w-4.5 text-[#c9a84c]" />
            <span>إعدادات ونظام عمل مستشار ترياق التلقائي</span>
          </h3>
          <p className="text-xs text-[#8fa87a] mt-1">
            صمم وحرر أسئلة اختبار التوصية الشخصي لربطه مع احتياجات العميل بدقة بالغة.
          </p>
        </div>

        <div className="flex items-center gap-3 self-stretch sm:self-auto">
          <button
            onClick={handleSaveAll}
            className="flex-1 sm:flex-initial bg-[#27ae60] hover:bg-[#218c4e] text-white text-xs font-bold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:shadow-sm cursor-pointer transition-colors"
          >
            <Save className="h-4 w-4" />
            <span>💾 حفظ التغييرات</span>
          </button>

          <button
            onClick={addQuestion}
            className="flex-1 sm:flex-initial bg-[#c9a84c] text-[#26321c] text-xs font-bold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-[#a07c2a] cursor-pointer transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة سؤال</span>
          </button>
        </div>
      </div>

      {/* Questions Stack */}
      {questions.length === 0 ? (
        <div className="text-center py-16 bg-[#1f2815] border border-[#789b64]/13 rounded-2xl flex flex-col items-center justify-center">
          <HelpCircle className="h-12 w-12 text-[#8fa87a] opacity-30 mb-3 animate-pulse" />
          <p className="text-sm text-[#8fa87a]">لا توجد أسئلة مضافة حتى الآن لراغب الشراء</p>
          <button
            onClick={addQuestion}
            className="mt-4 bg-[#c9a84c] text-[#26321c] text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer"
          >
            أنشئ سؤالك الأول
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, qIndex) => (
            <div
              key={q.id}
              className="bg-[#1f2815] border border-[#789b64]/13 rounded-2xl p-5 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <span className="h-7 w-7 bg-[#c9a84c] text-[#26321c] text-xs font-black rounded-lg flex items-center justify-center shrink-0 font-sans">
                    {qIndex + 1}
                  </span>
                  
                  <input
                    type="text"
                    value={q.q}
                    onChange={(e) => handleQuestionTextChange(qIndex, e.target.value)}
                    placeholder="اكتب صيغة السؤال التفاعلية هنا..."
                    className="flex-1 bg-[#283317] border border-[#789b64]/13 rounded-lg p-2.5 text-xs font-bold text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] transition-colors"
                  />
                </div>

                <button
                  onClick={() => {
                    if (confirm(`هل أنت متأكد من حذف السؤال رقم ${qIndex + 1} بالكامل؟`)) {
                      deleteQuestion(q.id);
                    }
                  }}
                  className="p-2 hover:bg-rose-500/10 rounded-lg border border-transparent hover:border-rose-500/30 text-[#8fa87a] hover:text-rose-450 transition-colors cursor-pointer shrink-0"
                  title="حذف السؤال"
                >
                  <Trash2 className="h-4.5 w-4.5 text-rose-400" />
                </button>
              </div>

              {/* Options mapping container */}
              <div className="space-y-2.5 pl-0 pr-0 md:pr-10">
                {q.opts.map((opt, optIndex) => (
                  <div
                    key={optIndex}
                    className="bg-[#283317] border border-[#789b64]/13 rounded-xl p-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 flex-1">
                      <span className="h-5 w-5 rounded-full border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 shrink-0 font-black">
                        ✓
                      </span>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => handleOptionTextChange(qIndex, optIndex, e.target.value)}
                        placeholder="ثبت نص الخيار..."
                        className="flex-1 bg-transparent border-b border-[#789b64]/13 py-1 text-xs text-[#dde8c8] focus:outline-none focus:border-[#c9a84c] transition-all font-medium"
                      />
                    </div>

                    <div className="flex items-center gap-3 self-stretch sm:self-auto">
                      <span className="text-[11px] text-[#5a7050] font-bold tracking-wide shrink-0">يستهدف:</span>
                      
                      {/* Products Dropdown mapping */}
                      <select
                        value={q.map?.[optIndex] || ''}
                        onChange={(e) => handleOptionMappingChange(qIndex, optIndex, e.target.value)}
                        className="bg-[#1f2815] border border-[#789b64]/13 text-[#dde8c8] text-xs font-semibold py-1.5 px-3 rounded-lg focus:outline-none focus:border-[#c9a84c] min-w-[140px]"
                      >
                        <option value="">لا يوجد منتج محدد</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </select>

                      <button
                        onClick={() => removeOptionFromQuestion(qIndex, optIndex)}
                        className="p-1 hover:bg-[#1f2815] rounded border border-transparent hover:border-rose-500/30 text-rose-450 hover:text-rose-400 cursor-pointer transition-colors"
                        title="حذف هذا الخيار"
                      >
                        <XCircle className="h-4.5 w-4.5 opacity-60 hover:opacity-100" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 md:pr-10">
                <button
                  onClick={() => addOptionToQuestion(qIndex)}
                  className="bg-[#283317] border border-[#789b64]/13 hover:border-[#c9a84c] text-xs font-bold text-[#8fa87a] hover:text-[#c9a84c] px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>إضافة خيار إجابة للسؤال</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
