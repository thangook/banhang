import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Customer from '../models/Customer.js';
import InventoryLog from '../models/InventoryLog.js';
import { productsData, customersData } from './mockData.js';

export const seedDatabase = async () => {
    try {
        console.log('Cleaning and seeding initial data...');

        // Clear existing data to ensure fresh VND values
        await Product.deleteMany({});
        await Customer.deleteMany({});
        await Order.deleteMany({});
        await InventoryLog.deleteMany({});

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

            const createdAt = new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000);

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
                createdAt
            });

            // Update customer totals
            customer.totalOrders += 1;
            customer.totalSpend += totalAmount;
        }

        await Order.insertMany(orders);

        // Save updated customers
        for (const customer of createdCustomers) {
            await customer.save();
        }

        console.log('Seeded 50 orders and updated customer stats.');
        console.log('Seeding complete!');
    } catch (error) {
        console.error('Seeding error:', error);
    }
};
