import React, { useState, useEffect } from 'react';
import { Package, TrendingUp, Users, Banknote } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { formatCurrency } from '../utils/format';
import { exportToExcel, exportToPDF } from '../utils/exportUtils';
import { FileDown, FileText, ChevronDown } from 'lucide-react';
import ReportPreviewModal from '../components/ReportPreviewModal';

const StatCard = ({ title, value, icon: Icon, trend }) => (
    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
            <div className={`text-sm font-medium mt-2 flex items-center gap-1 ${trend > 0 ? 'text-brand-primary' : trend < 0 ? 'text-red-500' : 'text-slate-400'}`}>
                <TrendingUp size={16} className={trend < 0 ? 'rotate-180' : ''} />
                <span>{Math.abs(trend)}% so với tuần trước</span>
            </div>
        </div>
        <div className="w-14 h-14 bg-brand-dashboard rounded-full flex items-center justify-center text-brand-primary">
            <Icon size={28} />
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isExporting, setIsExporting] = useState(false);
    const [showExportMenu, setShowExportMenu] = useState(false);

    // Preview states
    const [previewData, setPreviewData] = useState(null);
    const [previewType, setPreviewType] = useState(null); // 'excel' or 'pdf'
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [pdfPreviewUrl, setPdfPreviewUrl] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get('/api/dashboard/stats');

                // Translate the day names inside revenueData directly after fetching
                const vnDays = { 'Mon': 'T2', 'Tue': 'T3', 'Wed': 'T4', 'Thu': 'T5', 'Fri': 'T6', 'Sat': 'T7', 'Sun': 'CN' };
                const localizedData = res.data.revenueData.map(d => ({
                    ...d,
                    name: vnDays[d.name] || d.name
                }));

                setStats({ ...res.data, revenueData: localizedData });
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu dashboard:", error);

                // Set fallback empty data if DB is empty or connection fails
                setStats({
                    totalRevenue: 0,
                    totalOrders: 0,
                    activeCustomers: 0,
                    growthRate: 0,
                    revenueData: [],
                    lowStockProducts: []
                });
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const handleExport = async (type) => {
        try {
            setIsExporting(true);
            setShowExportMenu(false);
            const { data } = await axios.get('/api/reports/detailed');

            setPreviewData(data);
            setPreviewType(type);

            if (type === 'pdf') {
                const url = exportToPDF(data, true);
                setPdfPreviewUrl(url);
            }

            setIsPreviewOpen(true);
        } catch (error) {
            console.error('Export failed:', error);
            alert('Lỗi khi lấy dữ liệu báo cáo');
        } finally {
            setIsExporting(false);
        }
    };

    const handleFinalDownload = () => {
        if (previewType === 'excel') {
            exportToExcel(previewData);
        } else {
            exportToPDF(previewData, false);
        }
        setIsPreviewOpen(false);
    };

    if (loading || !stats) {
        return <div className="p-8 text-slate-500 font-medium">Đang tải phân tích dữ liệu...</div>;
    }

    return (
        <div className="space-y-6 animate-fade-in pb-20 md:pb-0">
            <div className="flex justify-between items-end mb-8 hidden md:flex">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Tổng Quan Bảng Điều Khiển</h1>
                    <p className="text-slate-500 font-medium mt-1">Chào mừng trở lại, Quản Trị Viên. Dữ liệu thời gian thực từ hệ thống.</p>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setShowExportMenu(!showExportMenu)}
                        disabled={isExporting}
                        className="btn-primary flex items-center gap-2"
                    >
                        {isExporting ? 'Đang xuất...' : 'Xuất Báo Cáo'}
                        <ChevronDown size={18} />
                    </button>

                    {showExportMenu && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in">
                            <button
                                onClick={() => handleExport('excel')}
                                className="w-full px-4 py-3 text-left text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-brand-primary flex items-center gap-3 transition-colors"
                            >
                                <FileDown size={18} /> Excel (.xlsx)
                            </button>
                            <button
                                onClick={() => handleExport('pdf')}
                                className="w-full px-4 py-3 text-left text-sm font-bold text-slate-700 hover:bg-emerald-50 hover:text-brand-primary flex items-center gap-3 transition-colors"
                            >
                                <FileText size={18} /> PDF (.pdf)
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Tổng Doanh Thu" value={formatCurrency(stats.totalRevenue)} icon={Banknote} trend={+12.5} />
                <StatCard title="Tổng Đơn Hàng" value={stats.totalOrders} icon={Package} trend={+8.2} />
                <StatCard title="Khách Hàng Active" value={stats.activeCustomers} icon={Users} trend={-2.4} />
                <StatCard title="Tốc Độ Tăng Trưởng" value={`${stats.growthRate}%`} icon={TrendingUp} trend={+4.1} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-[32px] shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-800 mb-6">Doanh Thu Theo Thời Gian (7 Ngày)</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.1)' }}
                                    itemStyle={{ color: '#059669', fontWeight: 'bold' }}
                                    formatter={(value) => formatCurrency(value)}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#059669" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-brand-primary p-8 rounded-[32px] text-white shadow-lg relative overflow-hidden flex flex-col">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-black/10 rounded-full blur-2xl"></div>

                    <h3 className="text-xl font-bold mb-2 relative z-10">Phân Tích Chuyên Sâu</h3>
                    <p className="text-emerald-100 font-medium mb-8 relative z-10">Chiết xuất trực tiếp từ kho hàng.</p>

                    <div className="space-y-4 relative z-10 flex-1">
                        {stats.lowStockProducts.length > 0 ? (
                            stats.lowStockProducts.map(product => (
                                <div key={product._id} className="bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                                    <div className="text-xs font-bold text-red-200 uppercase tracking-wider mb-1">Cần Nhập Hàng</div>
                                    <div className="font-semibold">{product.name}</div>
                                    <div className="text-sm mt-1">Tồn kho hiện tại: {product.stock} đơn vị</div>
                                </div>
                            ))
                        ) : (
                            <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                                <div className="text-xs font-bold text-emerald-100 uppercase tracking-wider mb-1">Hoàn Hảo</div>
                                <div className="font-semibold">Không có rủi ro thiếu hụt</div>
                                <div className="text-sm mt-1">Mức tồn kho đang rất khỏe mạnh.</div>
                            </div>
                        )}
                    </div>

                    <button className="w-full mt-6 py-3 bg-white text-brand-primary font-bold rounded-2xl hover:bg-emerald-50 transition-colors shadow-lg active:scale-95">
                        Xem Bản Phân Tích Đầy Đủ
                    </button>
                </div>
            </div>

            <ReportPreviewModal
                isOpen={isPreviewOpen}
                onClose={() => setIsPreviewOpen(false)}
                data={previewData}
                type={previewType}
                previewUrl={pdfPreviewUrl}
                onDownload={handleFinalDownload}
            />
        </div>
    );
};

export default Dashboard;
