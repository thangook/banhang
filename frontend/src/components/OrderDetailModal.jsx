import React from 'react';
import { X, Clock, Package, MapPin, Phone, User, Calendar, CheckCircle2, Truck, AlertCircle, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/format';

const StatusBadge = ({ status }) => {
    const colors = {
        'Chờ Xử Lý': 'bg-orange-100 text-orange-600',
        'Đang Giao': 'bg-blue-100 text-blue-600',
        'Hoàn Thành': 'bg-emerald-100 text-emerald-600',
        'Đã Hủy': 'bg-red-100 text-red-600'
    };

    const icons = {
        'Chờ Xử Lý': <ShoppingBag size={14} />,
        'Đang Giao': <Truck size={14} />,
        'Hoàn Thành': <CheckCircle2 size={14} />,
        'Đã Hủy': <X size={14} />
    };

    return (
        <span className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 ${colors[status] || 'bg-slate-100 text-slate-600'}`}>
            {icons[status]}
            {status}
        </span>
    );
};

const OrderDetailModal = ({ isOpen, onClose, order }) => {
    if (!isOpen || !order) return null;

    const formattedDate = new Date(order.createdAt).toLocaleString('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 md:p-0 transition-opacity animate-fade-in">
            <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
                    <div>
                        <div className="flex items-center gap-3">
                            <h2 className="text-2xl font-bold text-slate-800">{order.orderCode}</h2>
                            <StatusBadge status={order.status} />
                        </div>
                        <p className="text-sm text-slate-500 font-medium mt-1">{formattedDate}</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="overflow-y-auto p-6 md:p-8 custom-scrollbar space-y-8">
                    {/* Customer Info */}
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                            <User size={16} /> Thông Tin Khách Hàng
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-slate-400 font-medium mb-1">Tên khách hàng</p>
                                <p className="font-bold text-slate-800">{order.customer.name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 font-medium mb-1">Số điện thoại</p>
                                <p className="font-bold text-slate-800 flex items-center gap-1.5">
                                    <Phone size={14} className="text-slate-400" /> {order.customer.phone}
                                </p>
                            </div>
                            <div className="md:col-span-2">
                                <p className="text-xs text-slate-400 font-medium mb-1">Địa chỉ giao hàng</p>
                                <p className="font-bold text-slate-800 flex items-start gap-1.5">
                                    <MapPin size={14} className="text-slate-400 mt-1 flex-shrink-0" />
                                    {order.customer.address}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                            <Package size={16} /> Chi Tiết Mặt Hàng
                        </h3>
                        <div className="space-y-3">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                                            {item.product?.name?.charAt(0) || 'P'}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">{item.product?.name || 'Sản phẩm đã xóa'}</p>
                                            <p className="text-xs text-slate-500 font-medium">Số lượng: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-slate-400 font-medium mb-0.5">Giá đơn vị</p>
                                        <p className="font-bold text-slate-800">{formatCurrency(item.priceAtPurchase)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="flex justify-end pt-4 border-t border-slate-100">
                        <div className="text-right">
                            <p className="text-sm text-slate-500 font-medium mb-1">Tổng cộng (đã bao gồm thuế)</p>
                            <p className="text-3xl font-bold text-brand-primary">{formatCurrency(order.totalAmount)}</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                    <button onClick={onClose} className="px-6 py-3 font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors shadow-sm">
                        Đóng
                    </button>
                    {order.status === 'Chờ Xử Lý' && (
                        <button className="px-6 py-3 font-bold text-white bg-brand-primary hover:bg-brand-primary/90 rounded-xl shadow-md transition-all active:scale-95">
                            Xác Nhận Đơn Hàng
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderDetailModal;
