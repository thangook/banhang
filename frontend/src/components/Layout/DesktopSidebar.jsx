import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Leaf, Users } from 'lucide-react';

const DesktopSidebar = () => {
    const navItems = [
        { label: 'Tổng Quan', path: '/', icon: LayoutDashboard },
        { label: 'Sản Phẩm', path: '/products', icon: Package },
        { label: 'Khách Hàng', path: '/customers', icon: Users },
        { label: 'Đơn Hàng', path: '/orders', icon: ShoppingCart },
    ];

    return (
        <aside className="hidden md:flex flex-col w-72 bg-white h-screen border-r border-slate-100 shadow-sm fixed left-0 top-0 z-40">
            <div className="p-8 pb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center text-white font-bold shadow-soft">
                    <Leaf size={20} />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-slate-800 tracking-tight">AgriCoral</h1>
                    <p className="text-xs font-semibold text-brand-secondary/60 tracking-wider">HỆ THỐNG 2.0</p>
                </div>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
                <div className="text-xs font-bold text-slate-400 mb-4 px-4 tracking-wider">MENU CHÍNH</div>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-4 py-3.5 rounded-2xl font-medium transition-all duration-200 ${isActive
                                ? 'bg-brand-primary text-white shadow-soft'
                                : 'text-brand-secondary hover:bg-slate-50 hover:text-brand-primary'
                            }`
                        }
                    >
                        <item.icon size={20} strokeWidth={2.5} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-6 border-t border-slate-100">
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-full bg-slate-200" />
                    <div>
                        <div className="text-sm font-bold text-slate-800">Quản Trị Viên</div>
                        <div className="text-xs font-medium text-slate-500">Chủ Không Gian</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default DesktopSidebar;
