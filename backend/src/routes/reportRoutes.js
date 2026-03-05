import express from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Customer from '../models/Customer.js';

const router = express.Router();

// GET /api/reports/detailed
router.get('/detailed', async (req, res) => {
    try {
        const products = await Product.find().lean();
        const customers = await Customer.find().lean();
        const orders = await Order.find().populate('items.product').lean();

        // Calculate some stats for the report summary sheet if needed
        const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

        const categoryStats = products.reduce((acc, p) => {
            acc[p.category] = (acc[p.category] || 0) + 1;
            return acc;
        }, {});

        res.json({
            summary: {
                generateDate: new Date(),
                totalProducts: products.length,
                totalCustomers: customers.length,
                totalOrders: orders.length,
                totalRevenue,
                categoryStats
            },
            products,
            customers,
            orders
        });
    } catch (error) {
        console.error('Error generating report data:', error);
        res.status(500).json({ message: 'Lỗi khi lấy dữ liệu báo cáo' });
    }
});

export default router;
