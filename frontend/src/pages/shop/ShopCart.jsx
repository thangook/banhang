import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';

const ShopCart = () => {
    const { items, removeItem, updateQuantity, totalAmount, clearCart } = useCart();
    const navigate = useNavigate();

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-green-50/30 px-4">
                <div className="text-8xl mb-4">🛒</div>
                <h2 className="text-2xl font-extrabold text-slate-700 mb-2">Giỏ Hàng Trống</h2>
                <p className="text-slate-400 mb-6 text-center">Bạn chưa thêm sản phẩm nào. Hãy khám phá cửa hàng!</p>
                <Link
                    to="/shop/products"
                    className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold transition-colors shadow-lg shadow-emerald-200"
                >
                    <ShoppingBag size={18} /> Mua Sắm Ngay
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white py-10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-800">🛒 Giỏ Hàng</h1>
                        <p className="text-slate-400 text-sm mt-1">{items.length} sản phẩm đã chọn</p>
                    </div>
                    <button
                        onClick={clearCart}
                        className="text-red-400 hover:text-red-600 text-sm font-bold flex items-center gap-1 transition-colors"
                    >
                        <Trash2 size={14} /> Xóa tất cả
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map(({ product, quantity }) => {
                            const imgSrc = product.images?.[0] ? `/${product.images[0]}` : null;
                            return (
                                <div key={product._id} className="bg-white rounded-3xl p-4 shadow-sm border border-green-50 flex gap-4 items-center transition-all hover:shadow-md">
                                    {/* Image */}
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-green-50 to-emerald-50 shrink-0">
                                        {imgSrc ? (
                                            <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-3xl">🌿</div>
                                        )}
                                    </div>
                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <Link to={`/shop/product/${product._id}`} className="font-bold text-slate-800 hover:text-emerald-600 transition-colors line-clamp-1">{product.name}</Link>
                                        <p className="text-emerald-600 font-extrabold mt-0.5">{formatCurrency(product.price)}/kg</p>
                                    </div>
                                    {/* Quantity */}
                                    <div className="flex items-center border-2 border-slate-100 rounded-xl overflow-hidden shrink-0">
                                        <button
                                            onClick={() => updateQuantity(product._id, quantity - 1)}
                                            className="w-9 h-9 flex items-center justify-center text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="w-10 text-center font-extrabold text-slate-800 text-sm">{quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(product._id, quantity + 1)}
                                            className="w-9 h-9 flex items-center justify-center text-slate-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    {/* Subtotal */}
                                    <div className="text-right shrink-0 w-28 hidden sm:block">
                                        <p className="font-extrabold text-slate-800">{formatCurrency(product.price * quantity)}</p>
                                        <p className="text-xs text-slate-400">{quantity} kg</p>
                                    </div>
                                    {/* Remove */}
                                    <button
                                        onClick={() => removeItem(product._id)}
                                        className="p-2 text-slate-300 hover:text-red-500 transition-colors rounded-xl hover:bg-red-50"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-50 sticky top-24">
                            <h3 className="font-extrabold text-slate-800 text-lg mb-5">Tóm Tắt Đơn Hàng</h3>
                            <div className="space-y-3 mb-5">
                                {items.map(({ product, quantity }) => (
                                    <div key={product._id} className="flex justify-between text-sm">
                                        <span className="text-slate-500 line-clamp-1 flex-1 mr-2">{product.name} x{quantity}</span>
                                        <span className="text-slate-700 font-semibold shrink-0">{formatCurrency(product.price * quantity)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-dashed border-green-100 pt-4 mb-6">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-slate-600">Tổng cộng</span>
                                    <span className="text-2xl font-extrabold text-emerald-600">{formatCurrency(totalAmount)}</span>
                                </div>
                                <p className="text-xs text-slate-400 mt-1">Chưa bao gồm phí vận chuyển</p>
                            </div>
                            <button
                                onClick={() => navigate('/shop/checkout')}
                                className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-2xl font-extrabold text-base transition-all shadow-lg shadow-emerald-200 active:scale-95"
                            >
                                Đặt Hàng Ngay <ArrowRight size={18} />
                            </button>
                            <Link
                                to="/shop/products"
                                className="mt-3 flex items-center justify-center gap-1 text-slate-400 hover:text-emerald-600 text-sm font-medium transition-colors"
                            >
                                <ArrowLeft size={14} /> Tiếp tục mua sắm
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopCart;
