/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ToastContainer from './components/ToastContainer';
import Login from './components/Login';

// Pages
import OverviewPage from './components/OverviewPage';
import ProductsPage from './components/ProductsPage';
import BlogPage from './components/BlogPage';
import QuizPage from './components/QuizPage';
import TestimonialsPage from './components/TestimonialsPage';
import ContentPage from './components/ContentPage';
import NewsletterPage from './components/NewsletterPage';
import OrdersPage from './components/OrdersPage';
import SettingsPage from './components/SettingsPage';

import { X, FolderPlus, FilePlus, Star, Mail, LogOut } from 'lucide-react';

function DashboardContent({ onLogout }: { onLogout: () => void }) {
    const { activePage, navigate } = useApp();
    const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

    const renderActivePage = () => {
        switch (activePage) {
            case 'overview': return <OverviewPage />;
            case 'products': return <ProductsPage />;
            case 'blog': return <BlogPage />;
            case 'quiz': return <QuizPage />;
            case 'testimonials': return <TestimonialsPage />;
            case 'content': return <ContentPage />;
            case 'newsletter': return <NewsletterPage />;
            case 'orders': return <OrdersPage />;
            case 'settings': return <SettingsPage />;
            default: return <OverviewPage />;
        }
    };

    return (
        <div className="min-h-screen bg-[#161c0f] text-[#dde8c8] flex flex-row-reverse" dir="rtl">
            <Sidebar />

            <div className="flex-1 mr-64 flex flex-col min-h-screen relative overflow-x-hidden">
                {/* زرار تسجيل الخروج في أعلى يسار الصفحة */}
                <div className="absolute top-4 left-4 z-50">
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-2 px-3 py-2 bg-[#283317] hover:bg-red-900/40 border border-[#789b64]/30 hover:border-red-500/50 rounded-lg text-[#8fa87a] hover:text-red-400 text-xs font-bold transition-all cursor-pointer"
                    >
                        <LogOut className="h-4 w-4" />
                        خروج
                    </button>
                </div>

                <Topbar onOpenQuickAdd={() => setIsQuickAddOpen(true)} />

                <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
                    {renderActivePage()}
                </main>
            </div>

            <ToastContainer />

            {isQuickAddOpen && (
                <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
                    <div className="bg-[#1f2815] border border-[#789b64]/30 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl animate-in fade-in-50 zoom-in-95 duration-150">
                        <div className="p-4 border-b border-[#789b64]/13 flex justify-between items-center bg-[#283317]/25">
                            <h4 className="text-sm font-bold text-[#dde8c8]">⚡ إضافة سريعة إلى ترياق</h4>
                            <button
                                onClick={() => setIsQuickAddOpen(false)}
                                className="text-[#8fa87a] hover:text-[#dde8c8] p-1 cursor-pointer"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-5 grid grid-cols-2 gap-3.5">
                            <button
                                onClick={() => { setIsQuickAddOpen(false); navigate('products'); }}
                                className="flex flex-col items-center gap-2.5 p-4 bg-[#283317] hover:border-[#c9a84c] border border-[#789b64]/13 rounded-xl text-[#dde8c8] hover:text-[#c9a84c] group transition-all cursor-pointer shadow-sm"
                            >
                                <FolderPlus className="h-6 w-6 text-[#8fa87a] group-hover:text-[#c9a84c] transition-colors" />
                                <span className="text-xs font-bold leading-tight">منتج جديد</span>
                            </button>

                            <button
                                onClick={() => { setIsQuickAddOpen(false); navigate('blog'); }}
                                className="flex flex-col items-center gap-2.5 p-4 bg-[#283317] hover:border-[#c9a84c] border border-[#789b64]/13 rounded-xl text-[#dde8c8] hover:text-[#c9a84c] group transition-all cursor-pointer shadow-sm"
                            >
                                <FilePlus className="h-6 w-6 text-[#8fa87a] group-hover:text-[#c9a84c] transition-colors" />
                                <span className="text-xs font-bold leading-tight">مقالة جديدة</span>
                            </button>

                            <button
                                onClick={() => { setIsQuickAddOpen(false); navigate('testimonials'); }}
                                className="flex flex-col items-center gap-2.5 p-4 bg-[#283317] hover:border-[#c9a84c] border border-[#789b64]/13 rounded-xl text-[#dde8c8] hover:text-[#c9a84c] group transition-all cursor-pointer shadow-sm"
                            >
                                <Star className="h-6 w-6 text-[#8fa87a] group-hover:text-amber-400 transition-colors" />
                                <span className="text-xs font-bold leading-tight">تقييم جديد</span>
                            </button>

                            <button
                                onClick={() => { setIsQuickAddOpen(false); navigate('newsletter'); }}
                                className="flex flex-col items-center gap-2.5 p-4 bg-[#283317] hover:border-[#c9a84c] border border-[#789b64]/13 rounded-xl text-[#dde8c8] hover:text-[#c9a84c] group transition-all cursor-pointer shadow-sm"
                            >
                                <Mail className="h-6 w-6 text-[#8fa87a] group-hover:text-sky-400 transition-colors" />
                                <span className="text-xs font-bold leading-tight">نشرة بريدية</span>
                            </button>
                        </div>

                        <div className="p-3.5 bg-[#283317]/25 text-center text-[10px] text-[#5a7050] border-t border-[#789b64]/13">
                            برمجة وتوليف ترياق — الرفاهية المعززة بالذكاء الاصطناعي
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        sessionStorage.getItem("isAuthenticated") === "true"
    );

    const handleLogout = () => {
        sessionStorage.removeItem("isAuthenticated");
        setIsAuthenticated(false);
    };

    if (!isAuthenticated) {
        return <Login onLogin={() => setIsAuthenticated(true)} />;
    }

    return (
        <AppProvider>
            <DashboardContent onLogout={handleLogout} />
        </AppProvider>
    );
}