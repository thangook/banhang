import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 },
  attributes: {
    region: { type: String }, // vùng trồng
    ripeness: { type: String } // độ chín
  },
  status: { type: String, enum: ['Đang Bán', 'Bản Nháp', 'Hết Hàng'], default: 'Đang Bán' },
  images: [{ type: String }]
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
