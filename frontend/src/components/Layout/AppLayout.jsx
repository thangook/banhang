import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import DesktopSidebar from './DesktopSidebar';
import MobileBottomNav from './MobileBottomNav';

const AppLayout = () => {
    const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-brand-dashboard flex">
            {/* Desktop Sidebar */}
            <DesktopSidebar />

            {/* Main Content Area */}
            <main className="flex-1 md:ml-72 pb-20 md:pb-0 min-h-screen transition-all">
                <div className="p-4 md:p-8 max-w-7xl mx-auto">
                    {/* Header area for Mobile */}
                    <div className="md:hidden flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-800">AgriCoral</h1>
                        <div className="w-10 h-10 rounded-full bg-slate-200" />
                    </div>

                    <Outlet />
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <MobileBottomNav onAddClick={() => setIsAddMenuOpen(true)} />

            {/* Action Sheet (Mobile FAB interaction) */}
            {isAddMenuOpen && (
                <div className="md:hidden fixed inset-0 z-50 flex items-end justify-center bg-slate-900/20 backdrop-blur-sm transition-opacity" onClick={() => setIsAddMenuOpen(false)}>
                    <div
                        className="w-full bg-white rounded-t-[32px] p-6 pb-12 animate-slide-up shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />
                        <h3 className="text-xl font-bold mb-4">Thao Tác Nhanh</h3>
                        <div className="space-y-3">
                            <button className="w-full p-4 rounded-2xl bg-brand-primary/10 text-brand-primary font-bold text-left flex items-center justify-between">
                                <span>Thêm Mới Sản Phẩm</span>
                                <span className="text-xl">+</span>
                            </button>
                            <button className="w-full p-4 rounded-2xl bg-slate-100 text-slate-700 font-bold text-left flex items-center justify-between">
                                <span>Tạo Đơn Hàng</span>
                                <span className="text-xl">+</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AppLayout;
