import React from 'react';
import { X, Download, FileText, CheckCircle2, TrendingUp, Package, Users } from 'lucide-react';
import { formatCurrency } from '../utils/format';

const ReportPreviewModal = ({ isOpen, onClose, data, type, onDownload, previewUrl }) => {
    if (!isOpen || !data) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white rounded-[32px] w-full max-w-5xl h-[90vh] flex flex-col shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <FileText size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Xem Trước Báo Cáo</h2>
                            <p className="text-xs text-slate-500 font-medium">Định dạng: {type === 'excel' ? 'Microsoft Excel (.xlsx)' : 'Adobe PDF (.pdf)'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onDownload}
                            className="btn-primary py-2.5 px-6 flex items-center gap-2 shadow-lg shadow-emerald-200"
                        >
                            <Download size={18} />
                            Tải Xuống
                        </button>
                        <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors">
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden flex bg-slate-100/50">
                    {type === 'pdf' ? (
                        <div className="w-full h-full p-6">
                            <iframe
                                src={previewUrl}
                                className="w-full h-full rounded-2xl border border-slate-200 shadow-sm bg-white"
                                title="Report Preview"
                            />
                        </div>
                    ) : (
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            <div className="max-w-4xl mx-auto space-y-8">
                                {/* Excel Style Preview Summary */}
                                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-200">
                                    <div className="flex items-center gap-2 mb-6">
                                        <TrendingUp className="text-emerald-500" size={20} />
                                        <h3 className="font-bold text-slate-800 text-lg">Tóm Tắt Số Liệu (Summary)</h3>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <div className="space-y-1">
                                            <p className="text-xs text-slate-400 font-bold uppercase">Tổng Doanh Thu</p>
                                            <p className="text-xl font-bold text-emerald-600">{formatCurrency(data.summary.totalRevenue)}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs text-slate-400 font-bold uppercase">Đơn Hàng</p>
                                            <p className="text-xl font-bold text-slate-800">{data.summary.totalOrders}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs text-slate-400 font-bold uppercase">Sản Phẩm</p>
                                            <p className="text-xl font-bold text-slate-800">{data.summary.totalProducts}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-xs text-slate-400 font-bold uppercase">Khách Hàng</p>
                                            <p className="text-xl font-bold text-slate-800">{data.summary.totalCustomers}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Data Sheets Preview */}
                                <div className="space-y-4">
                                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                        <Package size={20} className="text-blue-500" /> Cấu Trúc Các Sheet Trong Excel
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {['Sản Phẩm', 'Khách Hàng', 'Đơn Hàng'].map((sheet) => (
                                            <div key={sheet} className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between">
                                                <span className="font-bold text-slate-700">{sheet}</span>
                                                <CheckCircle2 size={18} className="text-emerald-500" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl">
                                        <p className="text-sm text-emerald-800 font-medium">
                                            * File Excel sẽ bao gồm đầy đủ chi tiết mã SKU, thông tin liên lạc khách hàng và lịch sử đơn hàng theo định dạng bảng chuẩn.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Info */}
                <div className="p-4 bg-white border-t border-slate-100 text-center">
                    <p className="text-xs text-slate-400 font-medium italic">
                        Đây là bản xem trước kỹ thuật. Vui lòng nhấn "Tải Xuống" để lưu file chính thức về thiết bị của bạn.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ReportPreviewModal;
