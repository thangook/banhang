import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import Order from './models/Order.js';
import Customer from './models/Customer.js';
import InventoryLog from './models/InventoryLog.js';

dotenv.config();

const productsData = [
    { name: 'Bơ Hass Đắk Lắk', category: 'Trái Cây', price: 137500, stock: 150, region: 'Tây Nguyên', ripeness: 'Sắp chín' },
    { name: 'Sầu Riêng Ri6', category: 'Trái Cây', price: 300000, stock: 80, region: 'Vĩnh Long', ripeness: 'Chín thơm' },
    { name: 'Xoài Cát Hòa Lộc', category: 'Trái Cây', price: 105000, stock: 200, region: 'Tiền Giang', ripeness: 'Chín vàng' },
    { name: 'Thanh Long Ruột Đỏ', category: 'Trái Cây', price: 87500, stock: 300, region: 'Bình Thuận', ripeness: 'Tươi mới' },
    { name: 'Bưởi Da Xanh', category: 'Trái Cây', price: 170000, stock: 120, region: 'Bến Tre', ripeness: 'Mọng nước' },
    { name: 'Cam Sành Hàm Yên', category: 'Trái Cây', price: 62500, stock: 400, region: 'Tuyên Quang', ripeness: 'Chín ngọt' },
    { name: 'Vú Sữa Lò Rèn', category: 'Trái Cây', price: 175000, stock: 50, region: 'Tiền Giang', ripeness: 'Vừa hái' },
    { name: 'Măng Cụt Lái Thiêu', category: 'Trái Cây', price: 212500, stock: 100, region: 'Bình Dương', ripeness: 'Chín tới' },
    { name: 'Nhãn Xuồng Cơm Vàng', category: 'Trái Cây', price: 120000, stock: 180, region: 'Vũng Tàu', ripeness: 'Ngọt lịm' },
    { name: 'Dưa Lưới Huỳnh Long', category: 'Trái Cây', price: 225000, stock: 60, region: 'Long An', ripeness: 'Giòn ngọt' },
    { name: 'Cà Rốt Đà Lạt', category: 'Rau Củ', price: 45000, stock: 500, region: 'Lâm Đồng', ripeness: 'Tươi' },
    { name: 'Khoai Tây Vàng', category: 'Rau Củ', price: 55000, stock: 450, region: 'Đà Lạt', ripeness: 'Sạch' },
    { name: 'Bắp Cải Trắng', category: 'Rau Củ', price: 30000, stock: 600, region: 'Hải Dương', ripeness: 'Cuộn chặt' },
    { name: 'Cà Chua Beef', category: 'Rau Củ', price: 75000, stock: 250, region: 'Đà Lạt', ripeness: 'Đỏ mọng' },
    { name: 'Ớt Chuông Mix', category: 'Rau Củ', price: 112500, stock: 150, region: 'Đà Lạt', ripeness: 'Đủ màu' },
    { name: 'Hạt Điều Rang Muối', category: 'Đồ Khô', price: 375000, stock: 100, region: 'Bình Phước', ripeness: 'Giòn tan' },
    { name: 'Cà Phê Arabica', category: 'Đồ Khô', price: 450000, stock: 70, region: 'Cầu Đất', ripeness: 'Rang mộc' },
    { name: 'Trà Ô Long', category: 'Đồ Khô', price: 550000, stock: 50, region: 'Bảo Lộc', ripeness: 'Hương thơm' },
    { name: 'Tiêu Đen Phú Quốc', category: 'Đồ Khô', price: 262500, stock: 120, region: 'Kiên Giang', ripeness: 'Cay nồng' },
    { name: 'Mật Honey Nhãn', category: 'Đồ Khô', price: 325000, stock: 90, region: 'Hưng Yên', ripeness: 'Nguyên chất' }
];

const customersData = [
    { name: 'Nguyễn Hoàng Nam', email: 'nam.nguyen@gmail.com', phone: '0901234567', address: '123 Lê Lợi, Quận 1, TP.HCM' },
    { name: 'Trần Thị Thanh', email: 'thanh.tran@yahoo.com', phone: '0912345678', address: '456 Nguyễn Huệ, Quận 1, TP.HCM' },
    { name: 'Lê Văn Hùng', email: 'hung.le@outlook.com', phone: '0987654321', address: '789 CMT8, Quận 10, TP.HCM' },
    { name: 'Phạm Minh Đức', email: 'duc.pham@gmail.com', phone: '0933445566', address: '12 Trần Hưng Đạo, Quận 5, TP.HCM' },
    { name: 'Hoàng Anh Tuấn', email: 'tuan.ha@gmail.com', phone: '0944556677', address: '88 Nguyễn Trãi, Quận 1, TP.HCM' },
    { name: 'Đặng Thu Thảo', email: 'thao.dang@gmail.com', phone: '0955667788', address: '55 Lê văn Sỹ, Quận 3, TP.HCM' },
    { name: 'Bùi Xuân Huấn', email: 'huan.rose@gmail.com', phone: '0966778899', address: '22 Xô Viết Nghệ Tĩnh, Bình Thạnh' },
    { name: 'Vũ Thị Ngọc', email: 'ngoc.vu@gmail.com', phone: '0977889900', address: '101 Nam Kỳ Khởi Nghĩa, Quận 3' },
    { name: 'Đỗ Duy Mạnh', email: 'manh.do@gmail.com', phone: '0922334455', address: '15 Quang Trung, Gò Vấp' },
    { name: 'Ngô Kiến Huy', email: 'huy.ngo@gmail.com', phone: '0911223344', address: '33 Võ Văn Kiệt, Quận 1' }
];

const seed = async () => {
    try {
        let mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            console.log('Using local memory server for seed is not persistent...');
            // In a real env, user provides URI. For now, assume they want it in the target db.
            // If they are running memory server, seeding must happen within the same process.
            // But since this is a separate script, it needs an actual URI or it won't persist to the server.
            // I'll assume standard localhost if URI is missing for the script to attempt.
            mongoUri = 'mongodb://localhost:27017/agricoral';
        }

        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing
        await Product.deleteMany({});
        await Customer.deleteMany({});
        await Order.deleteMany({});
        await InventoryLog.deleteMany({});
        console.log('Cleared existing data.');

        // Insert Products
        const createdProducts = await Product.insertMany(productsData.map((p, i) => ({
            ...p,
            sku: `AGRI-${String(i + 1).padStart(3, '0')}`,
            status: 'Đang Bán',
            attributes: { region: p.region, ripeness: p.ripeness }
        })));
        console.log(`Seeded ${createdProducts.length} products.`);

        // Insert Customers
        const createdCustomers = await Customer.insertMany(customersData);
        console.log(`Seeded ${createdCustomers.length} customers.`);

        // Create 50 Orders
        const orders = [];
        const statuses = ['Chờ Xử Lý', 'Đang Giao', 'Hoàn Thành'];

        for (let i = 1; i <= 50; i++) {
            const customer = createdCustomers[Math.floor(Math.random() * createdCustomers.length)];
            const numItems = Math.floor(Math.random() * 3) + 1;
            const items = [];
            let totalAmount = 0;

            for (let j = 0; j < numItems; j++) {
                const product = createdProducts[Math.floor(Math.random() * createdProducts.length)];
                const quantity = Math.floor(Math.random() * 10) + 1;
                items.push({
                    product: product._id,
                    quantity,
                    priceAtPurchase: product.price
                });
                totalAmount += product.price * quantity;
            }

            orders.push({
                orderCode: `ORD-2026-${String(i).padStart(3, '0')}`,
                customer: {
                    name: customer.name,
                    phone: customer.phone,
                    address: customer.address
                },
                items,
                totalAmount,
                status: statuses[Math.floor(Math.random() * statuses.length)],
                createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000) // Random date in last 30 days
            });
        }

        await Order.insertMany(orders);
        console.log('Seeded 50 orders.');

        console.log('Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seed();
