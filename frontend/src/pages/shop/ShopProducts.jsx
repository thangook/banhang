import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, ShoppingCart, SlidersHorizontal, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';

const API_URL = '/api/products';

const STATUSES = ['Tất cả', 'Đang Bán', 'Hết Hàng'];

const ProductCard = ({ product }) => {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);
    const imgSrc = product.images?.[0] ? `/${product.images[0]}` : null;

    const handleAdd = (e) => {
        e.preventDefault();
        addItem(product, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    return (
        <Link to={`/shop/product/${product._id}`} className="group bg-white rounded-3xl shadow-sm hover:shadow-xl border border-green-50 hover:border-emerald-200 overflow-hidden transition-all duration-300 flex flex-col">
            <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 h-48">
                {imgSrc ? (
                    <img src={imgSrc} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl">🌿</div>
                )}
                {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="bg-red-500 text-white font-bold px-3 py-1 rounded-full text-sm">Hết Hàng</span>
                    </div>
                )}
                {product.region && (
                    <span className="absolute top-3 left-3 bg-white/90 text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-full shadow">📍 {product.region}</span>
                )}
            </div>
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-slate-800 text-sm mb-1 group-hover:text-emerald-600 transition-colors line-clamp-2">{product.name}</h3>
                <p className="text-xs text-slate-400 mb-3 flex-1 line-clamp-2">{product.description || 'Nông sản tươi sạch'}</p>
                <div className="flex items-center justify-between gap-2">
                    <p className="font-extrabold text-emerald-600">{formatCurrency(product.price)}</p>
                    <button
                        onClick={handleAdd}
                        disabled={product.stock === 0}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-90
                            ${added ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white'}
                            ${product.stock === 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
                    >
                        <ShoppingCart size={12} />
                        {added ? 'Đã thêm!' : 'Thêm'}
                    </button>
                </div>
            </div>
        </Link>
    );
};

const ShopProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('Tất cả');
    const [searchParams] = useSearchParams();

    useEffect(() => {
        axios.get(API_URL)
            .then(({ data }) => setProducts(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'Tất cả'
            ? true
            : statusFilter === 'Hết Hàng'
                ? p.stock === 0
                : p.stock > 0;
        return matchSearch && matchStatus;
    });

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50/50 to-white">
            {/* Page Header */}
            <div className="bg-white border-b border-green-100 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-extrabold text-slate-800 mb-1">🛒 Cửa Hàng Nông Sản</h1>
                    <p className="text-slate-400 text-sm">Chọn mua từ hàng trăm sản phẩm nông sản tươi sạch</p>
                </div>
            </div>

            {/* Filters */}
            <div className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-green-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Tìm kiếm sản phẩm..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                <X size={14} />
                            </button>
                        )}
                    </div>
                    {/* Status filter tabs */}
                    <div className="flex gap-2">
                        {STATUSES.map(s => (
                            <button
                                key={s}
                                onClick={() => setStatusFilter(s)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all whitespace-nowrap
                                    ${statusFilter === s ? 'bg-emerald-500 border-emerald-500 text-white shadow-md' : 'bg-white border-slate-200 text-slate-500 hover:border-emerald-300 hover:text-emerald-600'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="bg-white rounded-3xl h-68 animate-pulse border border-green-50"></div>
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-6xl mb-4">🔍</p>
                        <p className="text-slate-400 font-medium">Không tìm thấy sản phẩm nào</p>
                        <button onClick={() => { setSearch(''); setStatusFilter('Tất cả'); }} className="mt-4 text-emerald-600 font-bold hover:underline">Xoá bộ lọc</button>
                    </div>
                ) : (
                    <>
                        <p className="text-slate-400 text-sm mb-4 font-medium">Hiển thị <strong className="text-slate-700">{filtered.length}</strong> sản phẩm</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {filtered.map(p => <ProductCard key={p._id} product={p} />)}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ShopProducts;
