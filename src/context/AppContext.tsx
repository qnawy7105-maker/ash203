/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, BlogPost, Testimonial, QuizQuestion, Subscriber, Order, SiteSettings, PageName } from '../types';
import { getDB, saveDB, AppDB, PageContent } from '../services/db';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'ok' | 'err';
}

interface AppContextType {
  db: AppDB;
  activePage: PageName;
  navigate: (page: PageName) => void;
  toasts: ToastMessage[];
  showToast: (text: string, type?: 'ok' | 'err') => void;
  removeToast: (id: number) => void;
  
  // Products
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  
  // Blog
  addBlogPost: (post: Omit<BlogPost, 'id' | 'date'>) => void;
  updateBlogPost: (id: number, post: Partial<BlogPost>) => void;
  deleteBlogPost: (id: number) => void;
  
  // Testimonials
  addTestimonial: (test: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: number, test: Partial<Testimonial>) => void;
  deleteTestimonial: (id: number) => void;
  
  // Quiz
  updateQuiz: (questions: QuizQuestion[]) => void;
  
  // Subscribers
  addSubscriber: (name: string, email: string) => boolean;
  deleteSubscriber: (email: string) => void;
  
  // Orders
  addDemoOrder: () => void;
  updateOrderStatus: (id: number, status: Order['status']) => void;
  
  // Editors
  updateContent: (content: Partial<PageContent>) => void;
  updateSettings: (settings: Partial<SiteSettings>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [db, setDbState] = useState<AppDB>(() => getDB());
  const [activePage, setActivePageState] = useState<PageName>('overview');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Periodically persist any DB state changes
  useEffect(() => {
    saveDB(db);
  }, [db]);

  const showToast = (text: string, type: 'ok' | 'err' = 'ok') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigate = (page: PageName) => {
    setActivePageState(page);
  };

  // ── Products ──
  const addProduct = (prod: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...prod,
      id: Date.now(),
    };
    setDbState((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));
    showToast('تم إضافة المنتج الجديد بنجاح 🌱');
  };

  const updateProduct = (id: number, updated: Partial<Product>) => {
    setDbState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...updated } : p)),
    }));
    showToast('تم تعديل بيانات المنتج بنجاح بنجاح ✅');
  };

  const deleteProduct = (id: number) => {
    setDbState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
    showToast('تم حذف المنتج بنجاح 🗑');
  };

  // ── Blog ──
  const addBlogPost = (post: Omit<BlogPost, 'id' | 'date'>) => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
    };
    setDbState((prev) => ({
      ...prev,
      blog: [newPost, ...prev.blog],
    }));
    showToast('تم نشر المقالة الجديدة بنجاح 🎉');
  };

  const updateBlogPost = (id: number, updated: Partial<BlogPost>) => {
    setDbState((prev) => ({
      ...prev,
      blog: prev.blog.map((b) => (b.id === id ? { ...b, ...updated } : b)),
    }));
    showToast('تم تحديث المقالة بنجاح ✅');
  };

  const deleteBlogPost = (id: number) => {
    setDbState((prev) => ({
      ...prev,
      blog: prev.blog.filter((b) => b.id !== id),
    }));
    showToast('تم حذف المقالة بنجاح 🗑');
  };

  // ── Testimonials ──
  const addTestimonial = (test: Omit<Testimonial, 'id'>) => {
    const newTest: Testimonial = {
      ...test,
      id: Date.now(),
    };
    setDbState((prev) => ({
      ...prev,
      testimonials: [newTest, ...prev.testimonials],
    }));
    showToast('تم إضافة تقييم العميل بنجاح ⭐');
  };

  const updateTestimonial = (id: number, updated: Partial<Testimonial>) => {
    setDbState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) => (t.id === id ? { ...t, ...updated } : t)),
    }));
    showToast('تم تحديث التقييم بنجاح ✅');
  };

  const deleteTestimonial = (id: number) => {
    setDbState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
    showToast('تم حذف التقييم بنجاح 🗑');
  };

  // ── Quiz ──
  const updateQuiz = (questions: QuizQuestion[]) => {
    setDbState((prev) => ({
      ...prev,
      quiz: questions,
    }));
    showToast('تم حفظ تعديلات الاختبار بنجاح 🎯');
  };

  // ── Subscribers ──
  const addSubscriber = (name: string, email: string): boolean => {
    const trimmedEmail = email.trim().toLowerCase();
    const emails = db.subscribers.map((s) => s.email.toLowerCase());
    if (emails.includes(trimmedEmail)) {
      showToast('البريد الإلكتروني هذا مسجل بالفعل مسبقاً!', 'err');
      return false;
    }
    const newSub: Subscriber = {
      name: name.trim(),
      email: trimmedEmail,
      date: new Date().toISOString().split('T')[0],
    };
    setDbState((prev) => ({
      ...prev,
      subscribers: [newSub, ...prev.subscribers],
    }));
    showToast('تم إضافة المشترك في النشرة بنجاح 📬');
    return true;
  };

  const deleteSubscriber = (email: string) => {
    setDbState((prev) => ({
      ...prev,
      subscribers: prev.subscribers.filter((s) => s.email.toLowerCase() !== email.toLowerCase()),
    }));
    showToast('تم حذف المشترك من القائمة 🗑');
  };

  // ── Orders ──
  const addDemoOrder = () => {
    const clients = ['أحمد محمد الرويلي', 'سارة صالح العبدالله', 'خالد فهد منصور', 'منى ناصر القحطاني', 'عبدالله الشمري'];
    const productsList = [
      'خلطة سكينة × 2',
      'خلطة تركيز × 1',
      'خلطة طاقة × 3',
      'خلطة هضم × 1 وخلطة مناعة × 1',
      'خلطة توازن × 1',
    ];
    const prices = [178, 95, 297, 188, 92];
    const randIdx = Math.floor(Math.random() * clients.length);
    
    const newOrder: Order = {
      id: 1000 + db.orders.length + 1,
      customer: clients[randIdx],
      product: productsList[randIdx],
      total: prices[randIdx],
      date: new Date().toISOString().split('T')[0],
      status: 'قيد التنفيذ',
    };

    setDbState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
    }));
    showToast('تم توليد طلب تجريبي جديد بنجاح 🛒');
  };

  const updateOrderStatus = (id: number, status: Order['status']) => {
    setDbState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
    showToast(`تم تغيير حالة الطلب #${id} إلى: ${status} 📋`);
  };

  // ── Editors ──
  const updateContent = (contentData: Partial<PageContent>) => {
    setDbState((prev) => ({
      ...prev,
      content: { ...prev.content, ...contentData },
    }));
    showToast('تم حفظ محتوى الصفحات بنجاح ✨');
  };

  const updateSettings = (settingsData: Partial<SiteSettings>) => {
    setDbState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settingsData },
    }));
    showToast('تم حفظ الإعدادات بنجاح ⚙️');
  };

  return (
    <AppContext.Provider
      value={{
        db,
        activePage,
        navigate,
        toasts,
        showToast,
        removeToast,
        addProduct,
        updateProduct,
        deleteProduct,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        updateQuiz,
        addSubscriber,
        deleteSubscriber,
        addDemoOrder,
        updateOrderStatus,
        updateContent,
        updateSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
