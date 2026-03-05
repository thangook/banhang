import express from 'express';
import InventoryLog from '../models/InventoryLog.js';

const router = express.Router();

// Get recent logs
router.get('/', async (req, res) => {
    try {
        const logs = await InventoryLog.find()
            .populate('product', 'name sku')
            .sort({ createdAt: -1 })
            .limit(50);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
