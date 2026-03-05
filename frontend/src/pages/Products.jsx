import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Tag, MapPin, Sun, Image as ImageIcon } from 'lucide-react';
import { useToast } from '../components/ToastSystem/ToastProvider';
import axios from 'axios';
import AddEditProductModal from '../components/AddEditProductModal';
import { formatCurrency } from '../utils/format';

const API_URL = '/api/products';

const StatusBadge = ({ status }) => {
    const colors = {
        'Đang Bán': 'bg-brand-primary/10 text-brand-primary',
        'Bản Nháp': 'bg-slate-100 text-slate-600',
        'Hết Hàng': 'bg-red-100 text-red-600'
    };
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${colors[status] || colors['Bản Nháp']}`}>
            {status}
        </span>
    );
};

const Products = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToast } = useToast();

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(API_URL);
            setProducts(data);
        } catch (error) {
            addToast('Lỗi khi tải dữ liệu sản phẩm', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddData = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Bạn có chắc muốn xóa sản phẩm "${name}"?`)) return;

        try {
            await axios.delete(`${API_URL}/${id}`);
            addToast(`Đã xóa ${name} khỏi kho hàng`, 'success');
            fetchProducts();
        } catch (error) {
            addToast('Lỗi khi xóa sản phẩm', 'error');
        }
    };

    const filteredProducts = products.filter(p =>
        (p.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.sku || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-fade-in pb-20 md:pb-0">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Kho Hàng</h1>
                    <p className="text-slate-500 font-medium mt-1">Quản lý các sản phẩm nông nghiệp sạch của bạn</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Tìm mã SKU hoặc Tên..."
                            className="input-field pl-10 w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-secondary h-12">
                        <Filter size={18} />
                        <span className="md:hidden lg:inline">Bộ Lọc</span>
                    </button>
                    <button className="btn-primary h-12" onClick={handleAddData}>
                        <Plus size={18} />
                        <span>Thêm Sản Phẩm</span>
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20 text-slate-400">
                    <div className="w-8 h-8 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : (
                <>
                    {/* PC: High-Density Table View */}
                    <div className="hidden md:block bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
                        <div className="overflow-x-auto custom-scrollbar">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider font-bold">
                                        <th className="p-4 pl-6">Sản Phẩm</th>
                                        <th className="p-4">SKU</th>
                                        <th className="p-4">Danh Mục</th>
                                        <th className="p-4 text-right">Giá</th>
                                        <th className="p-4 text-right">Tồn Kho</th>
                                        <th className="p-4">Trạng Thái</th>
                                        <th className="p-4 text-center">Hành Động</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredProducts.map((product) => (
                                        <tr key={product._id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="p-4 pl-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-12 h-12 rounded-xl border border-slate-100 overflow-hidden bg-slate-50 flex-shrink-0 flex items-center justify-center">
                                                        {product.images && product.images.length > 0 ? (
                                                            <img src={`/uploads/${product.images[0]}`} alt={product.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <ImageIcon className="text-slate-300" size={20} />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-800">{product.name}</div>
                                                        <div className="text-xs text-slate-500 flex items-center gap-3 mt-1">
                                                            {product.attributes?.region && <span className="flex items-center gap-1"><MapPin size={12} /> {product.attributes.region}</span>}
                                                            {product.attributes?.ripeness && <span className="flex items-center gap-1"><Sun size={12} /> {product.attributes.ripeness}</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 font-mono text-sm text-slate-600">{product.sku}</td>
                                            <td className="p-4 text-sm font-medium text-slate-600">
                                                <span className="flex items-center gap-1.5"><Tag size={14} className="text-slate-400" /> {product.category}</span>
                                            </td>
                                            <td className="p-4 text-right font-bold text-slate-800">{formatCurrency(product.price)}</td>
                                            <td className="p-4 text-right">
                                                <span className={`font-bold ${product.stock < 50 ? 'text-orange-500' : 'text-slate-800'}`}>
                                                    {product.stock}
                                                </span>
                                            </td>
                                            <td className="p-4"><StatusBadge status={product.status} /></td>
                                            <td className="p-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button onClick={() => handleEdit(product)} className="p-2 text-slate-400 hover:text-brand-primary bg-white hover:bg-emerald-50 rounded-xl transition-colors shadow-sm border border-slate-100">
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(product._id, product.name)}
                                                        className="p-2 text-slate-400 hover:text-red-500 bg-white hover:bg-red-50 rounded-xl transition-colors shadow-sm border border-slate-100"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredProducts.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="p-8 text-center text-slate-400">
                                                Không tìm thấy sản phẩm nào
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Mobile: Card UI View */}
                    <div className="md:hidden space-y-4">
                        {filteredProducts.map((product) => (
                            <div key={product._id} className="bg-white p-5 rounded-[24px] shadow-sm border border-slate-100 relative">
                                <div className="flex gap-4 items-start mb-4">
                                    <div className="w-16 h-16 rounded-xl border border-slate-100 overflow-hidden bg-slate-50 flex-shrink-0 flex items-center justify-center">
                                        {product.images && product.images.length > 0 ? (
                                            <img src={`/uploads/${product.images[0]}`} alt={product.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <ImageIcon className="text-slate-300" size={24} />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <div className="font-mono text-xs text-slate-400">{product.sku}</div>
                                            <StatusBadge status={product.status} />
                                        </div>
                                        <h3 className="font-bold text-slate-800 text-lg leading-tight">{product.name}</h3>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4 text-sm">
                                    <div>
                                        <span className="text-slate-500 text-xs block mb-0.5">Danh Mục</span>
                                        <span className="font-semibold text-slate-700">{product.category}</span>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] text-slate-400 uppercase font-bold mb-1">Giá bán</span>
                                        <span className="font-bold text-slate-800">{formatCurrency(product.price)}</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-500 text-xs block mb-0.5">Tồn Kho</span>
                                        <span className={`font-bold ${product.stock < 50 ? 'text-orange-500' : 'text-slate-800'}`}>
                                            {product.stock} đv
                                        </span>
                                    </div>
                                    {product.attributes?.region && (
                                        <div>
                                            <span className="text-slate-500 text-xs block mb-0.5">Vùng Cấy</span>
                                            <span className="font-medium text-slate-700 truncate block">{product.attributes.region}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Miniature Image Gallery in Card */}
                                {product.images && product.images.length > 1 && (
                                    <div className="flex gap-2 mb-4 overflow-x-auto pb-1 custom-scrollbar">
                                        {product.images.slice(1).map((img, idx) => (
                                            <div key={idx} className="w-10 h-10 rounded-lg overflow-hidden border border-slate-100 flex-shrink-0">
                                                <img src={`/uploads/${img}`} alt="Product thumb" className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="flex gap-2 pt-4 border-t border-slate-50">
                                    <button
                                        onClick={() => handleEdit(product)}
                                        className="flex-1 py-2.5 bg-brand-primary/10 text-brand-primary font-bold rounded-xl flex justify-center items-center gap-2 hover:bg-brand-primary/20 transition-colors"
                                    >
                                        <Edit2 size={16} /> Sửa
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product._id, product.name)}
                                        className="py-2.5 px-4 bg-red-50 text-red-500 font-bold rounded-xl flex justify-center items-center hover:bg-red-100 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {filteredProducts.length === 0 && (
                            <div className="p-8 text-center text-slate-400 bg-white rounded-[24px] border border-slate-100">
                                Không tìm thấy sản phẩm nào
                            </div>
                        )}
                    </div>
                </>
            )}

            <AddEditProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={editingProduct}
                onSave={fetchProducts}
            />
        </div>
    );
};

export default Products;
