import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ArrowLeft, MapPin, Package, CheckCircle2, Minus, Plus, Leaf } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';

const API_URL = '/api/products';

const ShopProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [activeImg, setActiveImg] = useState(0);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        axios.get(`${API_URL}/${id}`)
            .then(({ data }) => setProduct(data))
            .catch(() => navigate('/shop/products'))
            .finally(() => setLoading(false));
    }, [id]);

    const handleAdd = () => {
        addItem(product, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-green-50">
            <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!product) return null;

    const images = product.images?.length > 0
        ? product.images.map(img => img.replace('http://localhost:5000', ''))
        : [null];

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-green-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-slate-400">
                    <Link to="/shop" className="hover:text-emerald-600 transition-colors">Trang chủ</Link>
                    <span>/</span>
                    <Link to="/shop/products" className="hover:text-emerald-600 transition-colors">Cửa hàng</Link>
                    <span>/</span>
                    <span className="text-slate-600 font-medium line-clamp-1">{product.name}</span>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 text-sm font-medium mb-6 transition-colors"
                >
                    <ArrowLeft size={16} /> Quay lại
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Image Gallery */}
                    <div className="space-y-3">
                        <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 shadow-lg">
                            {images[activeImg] ? (
                                <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-9xl">🌿</div>
                            )}
                        </div>
                        {images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto no-scrollbar">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImg(i)}
                                        className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-emerald-500 shadow-md' : 'border-green-100 opacity-60 hover:opacity-100'}`}
                                    >
                                        {img ? <img src={img} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-green-50 flex items-center justify-center text-2xl">🌿</div>}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        {/* Badges */}
                        <div className="flex flex-wrap gap-2 mb-3">
                            {product.stock > 0 ? (
                                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                                    <CheckCircle2 size={12} /> Còn Hàng ({product.stock} kg)
                                </span>
                            ) : (
                                <span className="bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full border border-red-200">Hết Hàng</span>
                            )}
                            {product.region && (
                                <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">
                                    <MapPin size={12} /> {product.region}
                                </span>
                            )}
                            {product.ripeness && (
                                <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full border border-yellow-100">
                                    <Leaf size={12} /> {product.ripeness}
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl font-extrabold text-slate-800 mb-2 leading-tight">{product.name}</h1>
                        <p className="text-slate-500 leading-relaxed mb-6">{product.description || 'Nông sản tươi sạch, chất lượng cao, được canh tác theo phương pháp tự nhiên.'}</p>

                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-5 mb-6 border border-emerald-100">
                            <p className="text-sm text-slate-400 font-medium mb-1">Đơn giá</p>
                            <p className="text-4xl font-extrabold text-emerald-600">{formatCurrency(product.price)}<span className="text-base text-slate-400 font-normal ml-1">/ kg</span></p>
                        </div>

                        {/* Quantity selector */}
                        {product.stock > 0 && (
                            <div className="flex items-center gap-4 mb-6">
                                <p className="text-sm font-bold text-slate-600">Số lượng (kg):</p>
                                <div className="flex items-center border-2 border-emerald-200 rounded-xl overflow-hidden">
                                    <button
                                        onClick={() => setQty(q => Math.max(1, q - 1))}
                                        className="w-10 h-10 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 transition-colors"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-12 text-center font-extrabold text-slate-800">{qty}</span>
                                    <button
                                        onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                                        className="w-10 h-10 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <p className="text-sm text-emerald-700 font-bold">{formatCurrency(product.price * qty)}</p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 mb-8">
                            <button
                                onClick={handleAdd}
                                disabled={product.stock === 0}
                                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-extrabold text-base transition-all active:scale-95 shadow-lg
                                    ${added ? 'bg-emerald-400 text-white shadow-emerald-200' : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-200'}
                                    ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <ShoppingCart size={20} />
                                {added ? '✅ Đã Thêm Vào Giỏ!' : 'Thêm Vào Giỏ Hàng'}
                            </button>
                            <Link
                                to="/shop/cart"
                                className="px-5 py-3.5 rounded-2xl font-bold border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 transition-colors flex items-center justify-center"
                            >
                                Xem Giỏ
                            </Link>
                        </div>

                        {/* Guarantees */}
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: '🚚', text: 'Giao hàng trong ngày' },
                                { icon: '🔄', text: 'Đổi trả trong 24h' },
                                { icon: '🌱', text: '100% tự nhiên' },
                                { icon: '💰', text: 'Thanh toán khi nhận' },
                            ].map((g, i) => (
                                <div key={i} className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
                                    <span className="text-lg">{g.icon}</span>
                                    <span className="text-xs text-slate-500 font-medium">{g.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopProductDetail;
