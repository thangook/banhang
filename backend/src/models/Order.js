import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderCode: { type: String, required: true, unique: true },
    customer: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true }
    },
    items: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
            quantity: { type: Number, required: true },
            priceAtPurchase: { type: Number, required: true }
        }
    ],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['Chờ Xử Lý', 'Đang Giao', 'Hoàn Thành', 'Đã Hủy'], default: 'Chờ Xử Lý' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
