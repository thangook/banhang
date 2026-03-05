import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ChevronRight, Leaf, Shield, Truck, Star, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';

const API_URL = '/api/products';

const CATEGORIES = [
    { label: 'Rau Củ', emoji: '🥬', filter: 'rau' },
    { label: 'Trái Cây', emoji: '🍓', filter: 'trai' },
    { label: 'Đặc Sản', emoji: '🌾', filter: 'dac' },
    { label: 'Thảo Mộc', emoji: '🌿', filter: 'thao' },
    { label: 'Hữu Cơ', emoji: '🌱', filter: 'huu' },
];

const ProductCard = ({ product }) => {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);
    const imgSrc = product.images?.[0]
        ? `/${product.images[0]}`
        : null;

    const handleAdd = (e) => {
        e.preventDefault();
        addItem(product, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    return (
        <Link to={`/shop/product/${product._id}`} className="group bg-white rounded-3xl shadow-sm hover:shadow-xl border border-green-50 hover:border-emerald-200 overflow-hidden transition-all duration-300 flex flex-col">
            <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 h-52">
                {imgSrc ? (
                    <img src={imgSrc} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-7xl">🌿</div>
                )}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {product.stock > 0 ? (
                        <span className="bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">Còn Hàng</span>
                    ) : (
                        <span className="bg-red-400 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">Hết Hàng</span>
                    )}
                    {product.region && (
                        <span className="bg-white/90 text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-full shadow">📍 {product.region}</span>
                    )}
                </div>
            </div>
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-slate-800 text-base mb-1 group-hover:text-emerald-600 transition-colors line-clamp-2">{product.name}</h3>
                <p className="text-xs text-slate-400 mb-3 line-clamp-2 flex-1">{product.description || 'Nông sản tươi sạch, chất lượng cao'}</p>
                <div className="flex items-center justify-between mt-auto">
                    <p className="font-extrabold text-emerald-600 text-lg">{formatCurrency(product.price)}</p>
                    <button
                        onClick={handleAdd}
                        disabled={product.stock === 0}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold transition-all active:scale-90 shadow-sm
                            ${added ? 'bg-emerald-500 text-white scale-95' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white'}
                            ${product.stock === 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                        <ShoppingCart size={14} />
                        {added ? 'Đã thêm!' : 'Thêm'}
                    </button>
                </div>
            </div>
        </Link>
    );
};

const ShopHome = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(API_URL)
            .then(({ data }) => setProducts(data.slice(0, 8)))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-emerald-600 via-green-500 to-teal-500 overflow-hidden">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-900/20 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] opacity-5 select-none">🌿</div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-white">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-white/30">
                            <Leaf size={14} />
                            100% Tự Nhiên · Không Hóa Chất
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-5">
                            Nông Sản Sạch<br />
                            <span className="text-yellow-300">Từ Vườn</span> Đến Bàn
                        </h1>
                        <p className="text-emerald-100 text-lg leading-relaxed mb-8 max-w-lg">
                            Mua nông sản tươi ngon trực tiếp từ nông trại. Đảm bảo sạch, tươi và giao hàng nhanh trong ngày.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link
                                to="/shop/products"
                                className="inline-flex items-center justify-center gap-2 bg-white text-emerald-700 px-7 py-3.5 rounded-2xl font-extrabold text-base shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                            >
                                <ShoppingCart size={18} /> Mua Ngay
                            </Link>
                            <a
                                href="#featured"
                                className="inline-flex items-center justify-center gap-2 border-2 border-white/50 text-white px-7 py-3.5 rounded-2xl font-bold text-base hover:bg-white/10 transition-all"
                            >
                                Xem Sản Phẩm <ArrowRight size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="bg-white border-b border-green-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { icon: <Truck size={20} className="text-emerald-500" />, title: 'Giao Hàng Ngay', desc: 'Trong ngày, đúng giờ' },
                            { icon: <Shield size={20} className="text-emerald-500" />, title: 'Đảm Bảo Chất Lượng', desc: 'Tươi ngon hoặc hoàn tiền' },
                            { icon: <Leaf size={20} className="text-emerald-500" />, title: '100% Hữu Cơ', desc: 'Không thuốc trừ sâu' },
                            { icon: <Star size={20} className="text-emerald-500" />, title: 'Đánh Giá Cao', desc: '4.9/5 từ 2,000+ khách' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-green-50 hover:bg-emerald-50 transition-colors">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">{item.icon}</div>
                                <div>
                                    <p className="font-bold text-slate-700 text-sm">{item.title}</p>
                                    <p className="text-slate-400 text-xs">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-12 bg-gradient-to-b from-white to-green-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-extrabold text-slate-800 mb-6">Danh Mục Sản Phẩm</h2>
                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {CATEGORIES.map(cat => (
                            <Link
                                key={cat.filter}
                                to={`/shop/products?cat=${cat.filter}`}
                                className="flex flex-col items-center gap-2 min-w-[90px] bg-white hover:bg-emerald-50 border border-green-100 hover:border-emerald-300 rounded-2xl px-4 py-4 transition-all shadow-sm hover:shadow-md group"
                            >
                                <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                                <span className="text-xs font-bold text-slate-600 whitespace-nowrap">{cat.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section id="featured" className="py-12 bg-green-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-extrabold text-slate-800">🌟 Sản Phẩm Nổi Bật</h2>
                            <p className="text-slate-400 text-sm mt-1">Được yêu thích nhất tuần này</p>
                        </div>
                        <Link to="/shop/products" className="flex items-center gap-1 text-emerald-600 font-bold text-sm hover:text-emerald-700 transition-colors">
                            Xem tất cả <ChevronRight size={16} />
                        </Link>
                    </div>
                    {loading ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="bg-white rounded-3xl h-72 animate-pulse border border-green-50"></div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {products.map(p => <ProductCard key={p._id} product={p} />)}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Banner */}
            <section id="about" className="py-16 bg-emerald-600">
                <div className="max-w-3xl mx-auto text-center px-4">
                    <p className="text-5xl mb-4">🌱</p>
                    <h2 className="text-3xl font-extrabold text-white mb-4">Nông Sản Sạch, Cuộc Sống Khoẻ</h2>
                    <p className="text-emerald-100 mb-8">Chúng tôi cam kết mang đến cho bạn những sản phẩm nông nghiệp sạch nhất, tươi ngon nhất, được canh tác theo phương pháp tự nhiên.</p>
                    <Link
                        to="/shop/products"
                        className="inline-flex items-center gap-2 bg-white text-emerald-700 px-8 py-3.5 rounded-2xl font-extrabold text-base shadow-xl hover:scale-105 transition-transform"
                    >
                        Khám Phá Ngay <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default ShopHome;
