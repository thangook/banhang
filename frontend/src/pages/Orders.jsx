import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingBag, Truck, CheckCircle2, MoreVertical, Calendar, ChevronRight, X } from 'lucide-react';
import axios from 'axios';
import OrderDetailModal from '../components/OrderDetailModal';
import { formatCurrency } from '../utils/format';

const API_URL = '/api/orders';

const StatusBadge = ({ status }) => {
    const configs = {
        'Chờ Xử Lý': { color: 'bg-orange-100 text-orange-600 border-orange-200', icon: <ShoppingBag size={12} /> },
        'Đang Giao': { color: 'bg-blue-100 text-blue-600 border-blue-200', icon: <Truck size={12} /> },
        'Hoàn Thành': { color: 'bg-emerald-100 text-emerald-600 border-emerald-200', icon: <CheckCircle2 size={12} /> },
        'Đã Hủy': { color: 'bg-red-100 text-red-600 border-red-200', icon: <X size={12} /> }
    };
    const config = configs[status] || { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: <ChevronRight size={12} /> };

    return (
        <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border ${config.color} shadow-sm transition-all animate-fade-in`}>
            {config.icon}
            {status}
        </span>
    );
};

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isIdOpen, setIsIdOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState('Tất cả');

    const statusBorders = {
        'Chờ Xử Lý': 'border-l-orange-500 hover:bg-orange-50/30',
        'Đang Giao': 'border-l-blue-500 hover:bg-blue-50/30',
        'Hoàn Thành': 'border-l-emerald-500 hover:bg-emerald-50/30',
        'Đã Hủy': 'border-l-red-500 hover:bg-red-50/30'
    };

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(API_URL);
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleOrderClick = (order) => {
        setSelectedOrder(order);
        setIsIdOpen(true);
    };

    const filterOptions = [
        { label: 'Tất cả', count: orders.length },
        { label: 'Chờ Xử Lý', count: orders.filter(o => o.status === 'Chờ Xử Lý').length },
        { label: 'Đang Giao', count: orders.filter(o => o.status === 'Đang Giao').length },
        { label: 'Hoàn Thành', count: orders.filter(o => o.status === 'Hoàn Thành').length },
        { label: 'Đã Hủy', count: orders.filter(o => o.status === 'Đã Hủy').length }
    ];

    const filteredOrders = activeFilter === 'Tất cả'
        ? orders
        : orders.filter(o => o.status === activeFilter);

    return (
        <div className="space-y-6 animate-fade-in pb-20 md:pb-0">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Quản Lý Đơn Hàng</h1>
                    <p className="text-slate-500 font-medium mt-1">Theo dõi và cập nhật trạng thái đơn hàng thời gian thực</p>
                </div>
            </div>

            {/* Status Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 pt-2 no-scrollbar border-b border-slate-100">
                {filterOptions.map(filter => (
                    <button
                        key={filter.label}
                        onClick={() => setActiveFilter(filter.label)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl whitespace-nowrap transition-all duration-300 font-bold text-sm border-2
                            ${activeFilter === filter.label
                                ? 'bg-brand-primary border-emerald-600 text-white shadow-lg shadow-emerald-200 scale-105'
                                : 'bg-white border-slate-100 text-slate-500 hover:border-brand-primary/30 hover:bg-emerald-50/30 hover:text-brand-primary'}
                        `}
                    >
                        <span>{filter.label}</span>
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] ${activeFilter === filter.label ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400 font-extrabold shadow-inner'}`}>
                            {filter.count || 0}
                        </span>
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <div className="w-8 h-8 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="grid gap-4">
                    {filteredOrders.map(order => (
                        <div
                            key={order._id}
                            onClick={() => handleOrderClick(order)}
                            className={`bg-white p-6 rounded-[24px] shadow-sm border border-slate-100 border-l-[6px] ${statusBorders[order.status] || 'border-l-slate-300'} flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all cursor-pointer group relative overflow-hidden`}
                        >
                            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-slate-50/50 to-transparent pointer-events-none"></div>

                            <div className="flex items-center gap-5 relative z-10">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner transition-transform group-hover:scale-110 duration-300
                                  ${order.status === 'Chờ Xử Lý' ? 'bg-orange-50 text-orange-500' : ''}
                                  ${order.status === 'Đang Giao' ? 'bg-blue-50 text-blue-500' : ''}
                                  ${order.status === 'Hoàn Thành' ? 'bg-emerald-50 text-emerald-500' : ''}
                                  ${order.status === 'Đã Hủy' ? 'bg-red-50 text-red-500' : ''}
                              `}>
                                    {order.status === 'Chờ Xử Lý' && <ShoppingBag size={24} />}
                                    {order.status === 'Đang Giao' && <Truck size={24} />}
                                    {order.status === 'Hoàn Thành' && <CheckCircle2 size={24} />}
                                    {order.status === 'Đã Hủy' && <X size={24} />}
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h3 className="font-extrabold text-slate-800 text-lg group-hover:text-brand-primary transition-colors">{order.orderCode}</h3>
                                        <span className="text-[11px] text-slate-400 font-bold bg-slate-50 px-2 py-0.5 rounded-lg flex items-center gap-1 border border-slate-100">
                                            <Calendar size={10} /> {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                        </span>
                                    </div>
                                    <p className="text-sm font-bold text-slate-500 uppercase tracking-tight">{order.customer.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between md:justify-end gap-6 md:gap-14 pl-0 md:pl-0 relative z-10">
                                <div className="text-center md:text-left">
                                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1.5 opacity-70">Số Lượng</p>
                                    <p className="font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-xl text-center">{order.items.length}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1.5 opacity-70">Tổng Tiền</p>
                                    <p className={`font-extrabold text-lg transition-colors
                                        ${order.status === 'Hoàn Thành' ? 'text-emerald-600' : ''}
                                        ${(order.status === 'Chờ Xử Lý' || order.status === 'Đang Giao') ? 'text-red-500' : ''}
                                        ${order.status === 'Đã Hủy' ? 'text-slate-400' : ''}
                                    `}>
                                        {formatCurrency(order.totalAmount)}
                                    </p>
                                </div>
                                <div className="hidden lg:block min-w-[140px]">
                                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1.5 opacity-70">Trạng Thái</p>
                                    <StatusBadge status={order.status} />
                                </div>
                                <button className="p-3 bg-slate-50 text-slate-400 hover:text-brand-primary hover:bg-emerald-50 rounded-2xl transition-all shadow-sm border border-slate-100 active:scale-90">
                                    <MoreVertical size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                    {orders.length === 0 && (
                        <div className="p-16 text-center text-slate-400 bg-white rounded-[40px] border border-dashed border-slate-200 shadow-inner">
                            <ShoppingBag className="mx-auto mb-4 opacity-20" size={48} />
                            <p className="text-lg font-bold text-slate-300">Hệ thống chưa ghi nhận đơn hàng nào</p>
                        </div>
                    )}
                </div>
            )}

            <OrderDetailModal
                isOpen={isIdOpen}
                onClose={() => setIsIdOpen(false)}
                order={selectedOrder}
            />
        </div>
    );
};

export default Orders;
