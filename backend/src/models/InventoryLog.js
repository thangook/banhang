import mongoose from 'mongoose';

const inventoryLogSchema = new mongoose.Schema({
    actionType: { type: String, enum: ['Import', 'Export'], required: true }, // Nhập/Xuất
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    reason: { type: String, required: true },
    staff: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model('InventoryLog', inventoryLogSchema);
