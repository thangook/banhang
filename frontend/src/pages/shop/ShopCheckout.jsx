import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, ArrowLeft, Loader, User, Phone, MapPin, FileText } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/format';

const ORDERS_URL = '/api/orders';

const ShopCheckout = () => {
    const { items, totalAmount, clearCart } = useCart();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [orderId, setOrderId] = useState('');

    const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.phone || !form.address) {
            setError('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ.');
            return;
        }
        setError('');
        setSubmitting(true);
        try {
            const orderPayload = {
                customer: {
                    name: form.name,
                    phone: form.phone,
                    address: form.address,
                },
                items: items.map(({ product, quantity }) => ({
                    product: product._id,
                    name: product.name,
                    quantity,
                    price: product.price,
                })),
                totalAmount,
                note: form.note,
                status: 'Chờ Xử Lý',
            };
            const { data } = await axios.post(ORDERS_URL, orderPayload);
            setOrderId(data.orderCode || data._id);
            clearCart();
            setSuccess(true);
        } catch (err) {
            console.error(err);
            setError('Đặt hàng thất bại. Vui lòng thử lại sau.');
        } finally {
            setSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-green-50/30 px-4">
                <div className="bg-white rounded-3xl p-10 shadow-xl max-w-md w-full text-center border border-emerald-100">
                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-100">
                        <CheckCircle2 size={40} className="text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Đặt Hàng Thành Công! 🎉</h2>
                    <p className="text-slate-400 mb-6">Cảm ơn bạn đã tin tưởng AgriCoral. Chúng tôi sẽ liên hệ xác nhận và giao hàng sớm nhất.</p>
                    {orderId && (
                        <div className="bg-emerald-50 rounded-2xl px-5 py-3 mb-6 border border-emerald-100">
                            <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider mb-1">Mã đơn hàng</p>
                            <p className="font-extrabold text-slate-800 text-lg">{orderId}</p>
                        </div>
                    )}
                    <Link
                        to="/shop"
                        className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-colors w-full"
                    >
                        Tiếp Tục Mua Sắm
                    </Link>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center p-8">
                <p className="text-slate-400 mb-4">Giỏ hàng của bạn đang trống.</p>
                <Link to="/shop/products" className="text-emerald-600 font-bold hover:underline">Mua sắm ngay</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50/30 to-white py-10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-emerald-600 text-sm font-medium mb-4 transition-colors">
                        <ArrowLeft size={16} /> Quay lại giỏ hàng
                    </button>
                    <h1 className="text-3xl font-extrabold text-slate-800">📋 Thông Tin Đặt Hàng</h1>
                    <p className="text-slate-400 text-sm mt-1">Điền đầy đủ thông tin để hoàn tất đơn hàng</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form */}
                    <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-5">
                        <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-50 space-y-5">
                            <h3 className="font-extrabold text-slate-700 text-base flex items-center gap-2"><User size={16} className="text-emerald-500" /> Thông Tin Giao Hàng</h3>
                            {[
                                { name: 'name', label: 'Họ và Tên *', placeholder: 'Nguyễn Văn An', icon: <User size={16} /> },
                                { name: 'phone', label: 'Số Điện Thoại *', placeholder: '0901 234 567', icon: <Phone size={16} /> },
                                { name: 'address', label: 'Địa Chỉ Giao Hàng *', placeholder: '123 Đường ABC, Quận 1, TP.HCM', icon: <MapPin size={16} /> },
                            ].map(field => (
                                <div key={field.name}>
                                    <label className="block text-sm font-bold text-slate-600 mb-1.5">{field.label}</label>
                                    <div className="relative">
                                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">{field.icon}</span>
                                        <input
                                            name={field.name}
                                            value={form[field.name]}
                                            onChange={handleChange}
                                            placeholder={field.placeholder}
                                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all"
                                        />
                                    </div>
                                </div>
                            ))}
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-1.5 flex items-center gap-1"><FileText size={14} className="text-emerald-500" /> Ghi chú (tùy chọn)</label>
                                <textarea
                                    name="note"
                                    value={form.note}
                                    onChange={handleChange}
                                    placeholder="Ví dụ: Giao buổi sáng, để trước cổng..."
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-sm transition-all resize-none"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-sm font-medium">
                                ⚠️ {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-extrabold text-base transition-all shadow-xl shadow-emerald-200 active:scale-95 disabled:opacity-60"
                        >
                            {submitting ? <><Loader size={18} className="animate-spin" /> Đang xử lý...</> : '✅ Xác Nhận Đặt Hàng'}
                        </button>
                    </form>

                    {/* Order Summary */}
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-50 h-fit sticky top-24">
                        <h3 className="font-extrabold text-slate-800 text-lg mb-4">Đơn Hàng Của Bạn</h3>
                        <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                            {items.map(({ product, quantity }) => {
                                const imgSrc = product.images?.[0] ? `/${product.images[0]}` : null;
                                return (
                                    <div key={product._id} className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-green-50 shrink-0">
                                            {imgSrc ? <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-xl">🌿</div>}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-slate-700 line-clamp-1">{product.name}</p>
                                            <p className="text-xs text-slate-400">x{quantity} kg</p>
                                        </div>
                                        <p className="text-sm font-extrabold text-emerald-600 shrink-0">{formatCurrency(product.price * quantity)}</p>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="border-t border-dashed border-green-100 pt-4">
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-slate-600">Tổng cộng</span>
                                <span className="text-xl font-extrabold text-emerald-600">{formatCurrency(totalAmount)}</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">💵 Thanh toán khi nhận hàng (COD)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopCheckout;
