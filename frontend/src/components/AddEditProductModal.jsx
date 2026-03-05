import React, { useState, useEffect } from 'react';
import { X, Upload, Trash2 } from 'lucide-react';
import axios from 'axios';
import { useToast } from './ToastSystem/ToastProvider';

const API_URL = '/api/products';

const AddEditProductModal = ({ isOpen, onClose, product, onSave }) => {
    const { addToast } = useToast();
    const isEdit = !!product;

    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        category: 'Trái Cây',
        price: '',
        stock: '',
        status: 'Đang Bán',
        region: '',
        ripeness: ''
    });

    const [existingImages, setExistingImages] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            if (product) {
                setFormData({
                    name: product.name || '',
                    sku: product.sku || '',
                    category: product.category || 'Trái Cây',
                    price: product.price || '',
                    stock: product.stock || '',
                    status: product.status || 'Đang Bán',
                    region: product.attributes?.region || '',
                    ripeness: product.attributes?.ripeness || ''
                });
                setExistingImages(product.images || []);
            } else {
                setFormData({
                    name: '',
                    sku: '',
                    category: 'Trái Cây',
                    price: '',
                    stock: '',
                    status: 'Đang Bán',
                    region: '',
                    ripeness: ''
                });
                setExistingImages([]);
            }
            setNewImages([]);
            setPreviewUrls([]);
        }
    }, [isOpen, product]);

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);

        const totalImages = existingImages.length + newImages.length + files.length;
        if (totalImages > 5) {
            addToast('Chỉ được phép tải lên tối đa 5 ảnh', 'error');
            return;
        }

        const validFiles = files.filter(f => /^image\/(jpeg|png|webp)$/.test(f.type));
        if (validFiles.length !== files.length) {
            addToast('Chỉ chấp nhận file ảnh (JPEG, PNG, WebP)', 'error');
        }

        setNewImages(prev => [...prev, ...validFiles]);

        const urls = validFiles.map(file => URL.createObjectURL(file));
        setPreviewUrls(prev => [...prev, ...urls]);
    };

    const removeNewImage = (index) => {
        setNewImages(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => {
            const newUrls = [...prev];
            URL.revokeObjectURL(newUrls[index]);
            newUrls.splice(index, 1);
            return newUrls;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('name', formData.name);
        data.append('sku', formData.sku);
        data.append('category', formData.category);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        data.append('status', formData.status);
        data.append('attributes.region', formData.region);
        data.append('attributes.ripeness', formData.ripeness);

        newImages.forEach(file => {
            data.append('images', file);
        });

        try {
            if (isEdit) {
                await axios.put(`${API_URL}/${product._id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                addToast('Đã cập nhật sản phẩm thành công', 'success');
            } else {
                await axios.post(API_URL, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                addToast('Đã thêm sản phẩm thành công', 'success');
            }
            onSave();
            onClose();
        } catch (error) {
            addToast(error.response?.data?.message || 'Có lỗi xảy ra', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 md:p-0">
            <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[90vh] flex flex-col shadow-xl animate-fade-in relative">
                <div className="flex justify-between items-center p-6 border-b border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-800">
                        {isEdit ? 'Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}
                    </h2>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="overflow-y-auto p-6 custom-scrollbar">
                    <form id="product-form" onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Tên Sản Phẩm*</label>
                                <input required type="text" className="input-field w-full" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Mã SKU*</label>
                                <input required type="text" className="input-field w-full" value={formData.sku} onChange={e => setFormData({ ...formData, sku: e.target.value })} />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Giá (VNĐ)*</label>
                                <input required type="number" step="0.01" min="0" className="input-field w-full" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Số lượng Tồn Kho*</label>
                                <input required type="number" min="0" className="input-field w-full" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Danh Mục</label>
                                <select className="input-field w-full" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    <option value="Trái Cây">Trái Cây</option>
                                    <option value="Rau Củ">Rau Củ</option>
                                    <option value="Đồ Khô">Đồ Khô</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Trạng Thái</label>
                                <select className="input-field w-full" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                    <option value="Đang Bán">Đang Bán</option>
                                    <option value="Hết Hàng">Hết Hàng</option>
                                    <option value="Bản Nháp">Bản Nháp</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Vùng Trồng Cấy</label>
                                <input type="text" placeholder="VD: Đà Lạt" className="input-field w-full" value={formData.region} onChange={e => setFormData({ ...formData, region: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Độ Chín/Tình Trạng</label>
                                <input type="text" placeholder="VD: Sẵn sàng dùng" className="input-field w-full" value={formData.ripeness} onChange={e => setFormData({ ...formData, ripeness: e.target.value })} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Hình Ảnh (Tối đa 5 ảnh)
                            </label>

                            <div className="flex flex-wrap gap-4 mt-2">
                                {/* Hiện ảnh đã có từ server */}
                                {existingImages.map((imgName, idx) => (
                                    <div key={`exist-${idx}`} className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200">
                                        <img src={`/uploads/${imgName}`} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                                        <div className="absolute top-0 right-0 bg-black/40 text-white p-1 text-xs">Cũ</div>
                                    </div>
                                ))}

                                {/* Hiện ảnh mới tải lên */}
                                {previewUrls.map((url, idx) => (
                                    <div key={`new-${idx}`} className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 group">
                                        <img src={url} alt={`New Preview ${idx}`} className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => removeNewImage(idx)}
                                            className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                        <div className="absolute top-0 left-0 bg-brand-primary text-white p-1 text-[10px] uppercase font-bold">Mới</div>
                                    </div>
                                ))}

                                {/* Nút thêm ảnh */}
                                {(existingImages.length + newImages.length) < 5 && (
                                    <label className="flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed border-slate-300 rounded-xl hover:border-brand-primary hover:bg-emerald-50 cursor-pointer transition-colors text-slate-500 hover:text-brand-primary">
                                        <Upload size={24} className="mb-1" />
                                        <span className="text-[10px] font-bold">Thêm ảnh</span>
                                        <input type="file" multiple accept="image/jpeg, image/png, image/webp" className="hidden" onChange={handleFileChange} />
                                    </label>
                                )}
                            </div>
                            <p className="text-xs text-slate-400 mt-2">Cho phép file JPEG, PNG, WebP (Tối đa 5MB/file)</p>
                        </div>
                    </form>
                </div>

                <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 rounded-b-[32px]">
                    <button type="button" onClick={onClose} className="px-6 py-3 font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors">
                        Hủy
                    </button>
                    <button type="submit" form="product-form" disabled={loading} className="px-6 py-3 font-bold text-white bg-brand-primary hover:bg-brand-primary/90 rounded-xl shadow-sm hover:shadow-md transition-all disabled:opacity-70 flex items-center gap-2">
                        {loading ? 'Đang Xử Lý...' : (isEdit ? 'Cập Nhật' : 'Lưu Sản Phẩm')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddEditProductModal;
