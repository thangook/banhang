import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './src/models/Product.js';
import Order from './src/models/Order.js';
import InventoryLog from './src/models/InventoryLog.js';

dotenv.config();

const seedDatabase = async () => {
    try {
        console.log('Seeding against active localhost Mongo instance...');
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agricoral');
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await Product.deleteMany({});
        await Order.deleteMany({});
        await InventoryLog.deleteMany({});
        console.log('Cleared existing collections.');

        // Seed Products
        const productsData = [
            { name: 'Organic Hass Avocados', sku: 'VD-AVO-001', category: 'Fruits', price: 4.5, stock: 12, status: 'Active', attributes: { region: 'Da Lat', ripeness: 'Ready to eat' } },
            { name: 'Hoa Loc Mangoes', sku: 'VD-MAN-002', category: 'Fruits', price: 3.2, stock: 45, status: 'Active', attributes: { region: 'Mekong Delta', ripeness: 'Firm' } },
            { name: 'Robusta Coffee Beans', sku: 'VD-CFE-003', category: 'Dry Goods', price: 12.0, stock: 0, status: 'Out of Stock', attributes: { region: 'Buon Ma Thuot', ripeness: 'Roasted' } },
            { name: 'Mandalin Oranges', sku: 'VD-ORG-004', category: 'Fruits', price: 2.8, stock: 200, status: 'Active', attributes: { region: 'Can Tho', ripeness: 'Ripe' } },
        ];

        const products = await Product.insertMany(productsData);
        console.log(`Inserted ${products.length} products.`);

        // Seed past 7 days of fake orders to create a realistic chart
        const ordersData = [];
        const orderStatuses = ['Completed', 'Shipped', 'Pending'];
        let orderCodeCounter = 1000;

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);

            // Generate 1-5 random orders per day
            const numOrders = Math.floor(Math.random() * 5) + 1;

            for (let j = 0; j < numOrders; j++) {
                const randomProduct = products[Math.floor(Math.random() * products.length)];
                const quantity = Math.floor(Math.random() * 10) + 1;
                const totalAmount = quantity * randomProduct.price;

                ordersData.push({
                    orderCode: `ORD-2026-${orderCodeCounter++}`,
                    customer: { name: `Customer ${orderCodeCounter}`, phone: '0901234567', address: 'HCM City' },
                    items: [{ product: randomProduct._id, quantity, priceAtPurchase: randomProduct.price }],
                    totalAmount,
                    status: orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
                    createdAt: date,
                    updatedAt: date
                });
            }
        }

        const orders = await Order.insertMany(ordersData);
        console.log(`Inserted ${orders.length} orders across the last 7 days.`);

        console.log('Seeding successful!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
}

seedDatabase();
