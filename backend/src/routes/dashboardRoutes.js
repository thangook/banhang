import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import InventoryLog from '../models/InventoryLog.js';

const router = express.Router();

// Get Dashboard Statistics
router.get('/stats', async (req, res) => {
    try {
        // 1. Total Revenue
        const orders = await Order.find({ status: { $ne: 'Cancelled' } });
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

        // 2. Total Orders
        const totalOrders = orders.length;

        // 3. Active Customers (Unique customers)
        const uniqueCustomers = new Set(orders.map(order => order.customer.phone)).size;

        // 4. Products needing restock
        const lowStockProducts = await Product.find({ stock: { $lt: 20 } }).limit(5);

        // Calculate Growth (dummy logic based on order count for now)
        const growthRate = totalOrders > 0 ? 15.8 : 0;

        // For revenue chart (Group by day for the last 7 days - simplified)
        const last7Days = Array.from({ length: 7 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            return d.toISOString().split('T')[0];
        }).reverse();

        const revenueData = last7Days.map(dateStr => {
            const dayOrders = orders.filter(o => o.createdAt.toISOString().split('T')[0] === dateStr);
            const dayRevenue = dayOrders.reduce((sum, o) => sum + o.totalAmount, 0);
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const dayName = days[new Date(dateStr).getDay()];

            return { name: dayName, revenue: dayRevenue };
        });

        res.json({
            totalRevenue,
            totalOrders,
            activeCustomers: uniqueCustomers,
            growthRate,
            revenueData,
            lowStockProducts
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
