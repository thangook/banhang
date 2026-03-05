import React, { useState, useEffect } from 'react';
import { Search, Plus, Mail, Phone, MapPin, MoreVertical, Trash2, Edit2, User, ChevronRight, UserPlus } from 'lucide-react';
import axios from 'axios';
import { useToast } from '../components/ToastSystem/ToastProvider';
import { formatCurrency } from '../utils/format';

const API_URL = '/api/customers';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const { addToast } = useToast();

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(API_URL);
            setCustomers(data);
        } catch (error) {
            console.error('Error fetching customers:', error);
            addToast('Không thể tải dữ liệu khách hàng', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Bạn có chắc muốn xóa khách hàng "${name}"?`)) return;
        try {
            await axios.delete(`${API_URL}/${id}`);
            addToast(`Đã xóa khách hàng ${name}`, 'success');
            fetchCustomers();
        } catch (error) {
            addToast('Lỗi khi xóa khách hàng', 'error');
        }
    };

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.email && c.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        c.phone.includes(searchTerm)
    );

    return (
        <div className="space-y-6 animate-fade-in pb-20 md:pb-0">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Khách Hàng</h1>
                    <p className="text-slate-500 font-medium mt-1">Quản lý mạng lưới khách hàng và đối tác của AgriCoral</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm tên, email, sđt..."
                            className="input-field pl-10 w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-primary h-12">
                        <UserPlus size={18} />
                        <span>Thêm Khách Hàng</span>
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20 text-slate-400">
                    <div className="w-8 h-8 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : (
                <>
                    {/* PC Table */}
                    <div className="hidden md:block bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider font-bold">
                                    <th className="p-4 pl-6">Khách Hàng</th>
                                    <th className="p-4">Liên Hệ</th>
                                    <th className="p-4">Địa Chỉ</th>
                                    <th className="p-4 text-right">Đơn Hàng</th>
                                    <th className="p-4 text-right">Tổng Chi Tiêu</th>
                                    <th className="p-4 text-center">Thao Tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredCustomers.map((customer) => (
                                    <tr key={customer._id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="p-4 pl-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                                                    {customer.name.charAt(0)}
                                                </div>
                                                <div className="font-bold text-slate-800">{customer.name}</div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm text-slate-600 flex flex-col gap-1">
                                                <span className="flex items-center gap-1.5"><Mail size={14} className="text-slate-400" /> {customer.email || 'N/A'}</span>
                                                <span className="flex items-center gap-1.5"><Phone size={14} className="text-slate-400" /> {customer.phone}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="text-sm text-slate-600 flex items-center gap-1.5 truncate max-w-[200px]">
                                                <MapPin size={14} className="text-slate-400" /> {customer.address || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right font-semibold text-slate-700">{customer.totalOrders}</td>
                                        <td className="p-4 text-right font-bold text-brand-primary">
                                            <span className="text-slate-400 text-xs">₫</span>
                                            {formatCurrency(customer.totalSpend)}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button className="p-2 text-slate-400 hover:text-brand-primary transition-colors">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(customer._id, customer.name)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredCustomers.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="p-12 text-center text-slate-400">
                                            Chưa có dữ liệu khách hàng.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-4">
                        {filteredCustomers.map((customer) => (
                            <div key={customer._id} className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                                            {customer.name.charAt(0)}
                                        </div>
                                        <div className="font-bold text-slate-800">{customer.name}</div>
                                    </div>
                                    <button className="text-slate-400"><MoreVertical size={20} /></button>
                                </div>
                                <div className="space-y-2 text-sm text-slate-600 mb-4">
                                    <div className="flex items-center gap-2"><Mail size={14} /> {customer.email || 'N/A'}</div>
                                    <div className="flex items-center gap-2"><Phone size={14} /> {customer.phone}</div>
                                    <div className="flex items-center gap-2"><MapPin size={14} /> {customer.address || 'N/A'}</div>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                                    <div>
                                        <div className="text-[10px] text-slate-400 uppercase font-bold">Tổng chi tiêu</div>
                                        <div className="text-brand-primary font-bold">{formatCurrency(customer.totalSpend)}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[10px] text-slate-400 uppercase font-bold">Đơn hàng</div>
                                        <div className="text-slate-700 font-bold">{customer.totalOrders}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Customers;
