import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Leaf, Menu, X, Phone, MapPin, Mail } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const ShopLayout = () => {
    const { totalItems } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col bg-white font-sans">
            {/* Navbar */}
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-green-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link to="/shop" className="flex items-center gap-2 group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:shadow-emerald-300 transition-shadow">
                                <Leaf size={18} className="text-white" />
                            </div>
                            <div className="leading-tight">
                                <p className="font-extrabold text-emerald-700 text-lg tracking-tight">AgriCoral</p>
                                <p className="text-[10px] text-emerald-400 font-semibold -mt-0.5 uppercase tracking-widest">Nông Sản Sạch</p>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            <Link to="/shop" className="text-slate-600 hover:text-emerald-600 font-semibold transition-colors text-sm">Trang Chủ</Link>
                            <Link to="/shop/products" className="text-slate-600 hover:text-emerald-600 font-semibold transition-colors text-sm">Cửa Hàng</Link>
                            <a href="#about" className="text-slate-600 hover:text-emerald-600 font-semibold transition-colors text-sm">Giới Thiệu</a>
                            <a href="#contact" className="text-slate-600 hover:text-emerald-600 font-semibold transition-colors text-sm">Liên Hệ</a>
                        </nav>

                        {/* Right Actions */}
                        <div className="flex items-center gap-3">
                            <Link
                                to="/shop/cart"
                                className="relative flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all shadow-md shadow-emerald-200 hover:shadow-emerald-300 active:scale-95"
                            >
                                <ShoppingCart size={18} />
                                <span className="hidden sm:inline">Giỏ Hàng</span>
                                {totalItems > 0 && (
                                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-md animate-bounce">
                                        {totalItems > 9 ? '9+' : totalItems}
                                    </span>
                                )}
                            </Link>
                            <button
                                className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-green-50"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-green-100 bg-white px-4 py-4 space-y-2 animate-fade-in">
                        <Link to="/shop" className="block py-2 text-slate-700 font-semibold hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>🏠 Trang Chủ</Link>
                        <Link to="/shop/products" className="block py-2 text-slate-700 font-semibold hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>🛒 Cửa Hàng</Link>
                        <a href="#about" className="block py-2 text-slate-700 font-semibold hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>ℹ️ Giới Thiệu</a>
                        <a href="#contact" className="block py-2 text-slate-700 font-semibold hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>📞 Liên Hệ</a>
                    </div>
                )}
            </header>

            {/* Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer id="contact" className="bg-emerald-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                                    <Leaf size={16} className="text-white" />
                                </div>
                                <span className="font-extrabold text-xl">AgriCoral</span>
                            </div>
                            <p className="text-emerald-200 text-sm leading-relaxed">
                                Nông sản sạch, tươi ngon từ vườn đến bàn ăn của bạn. Camkết 100% tự nhiên, không hóa chất.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-4">Liên Hệ</h4>
                            <div className="space-y-3 text-sm text-emerald-200">
                                <div className="flex items-center gap-3">
                                    <Phone size={16} className="text-emerald-400 shrink-0" />
                                    <span>0901 234 567</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail size={16} className="text-emerald-400 shrink-0" />
                                    <span>nongsan@agricoral.vn</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin size={16} className="text-emerald-400 shrink-0" />
                                    <span>123 Đường Nông Nghiệp, TP.HCM</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-4">Chính Sách</h4>
                            <div className="space-y-2 text-sm text-emerald-200">
                                <p>✅ Giao hàng trong ngày</p>
                                <p>✅ Đổi trả trong 24h</p>
                                <p>✅ Thanh toán khi nhận hàng</p>
                                <p>✅ Sản phẩm tươi đảm bảo</p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-emerald-800 mt-8 pt-6 text-center text-emerald-400 text-xs">
                        © 2026 AgriCoral. Nông sản sạch Việt Nam.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default ShopLayout;
