import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Plus, Users } from 'lucide-react';

const MobileBottomNav = ({ onAddClick }) => {
    const navItems = [
        { label: 'Tổng Quan', path: '/', icon: LayoutDashboard },
        { label: 'Sản Phẩm', path: '/products', icon: Package },
        { label: 'Khách Hàng', path: '/customers', icon: Users },
        { label: 'Đơn Hàng', path: '/orders', icon: ShoppingCart },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-white/40 pb-safe z-50">
            <div className="flex justify-around items-center h-16 px-2 relative">
                {navItems.map((item, index) => {
                    // Add spacing for the middle FAB if we have exactly 4 items
                    const isMiddle = index === 1; // Position it between "Sản Phẩm" and "Khách Hàng"

                    return (
                        <React.Fragment key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex flex-col items-center justify-center w-16 h-full transition-colors ${isActive ? 'text-brand-primary' : 'text-slate-400'
                                    }`
                                }
                            >
                                <item.icon size={22} strokeWidth={2.5} />
                                <span className="text-[10px] font-semibold mt-1">{item.label}</span>
                            </NavLink>

                            {isMiddle && (
                                <div className="w-16 flex justify-center">
                                    <button
                                        onClick={onAddClick}
                                        className="absolute -top-6 w-14 h-14 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-lg transform transition active:scale-95 border-4 border-brand-dashboard"
                                    >
                                        <Plus size={24} strokeWidth={3} />
                                    </button>
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};

export default MobileBottomNav;
