import express from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import Product from '../models/Product.js';
import InventoryLog from '../models/InventoryLog.js';

const router = express.Router();

// Multer configuration for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, `${unique}-${file.originalname}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024, files: 5 }, // 5 MB per file, max 5 files
    fileFilter: (req, file, cb) => {
        if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) cb(null, true);
        else cb(new Error('Only JPEG/PNG/WebP images are allowed'));
    },
});

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new product with images
router.post('/', upload.array('images', 5), async (req, res) => {
    try {
        const productData = { ...req.body };
        // multer stores files in req.files
        if (req.files && req.files.length) {
            productData.images = req.files.map((f) => f.filename);
        }
        const product = new Product(productData);
        const newProduct = await product.save();

        // Log inventory creation
        await new InventoryLog({
            actionType: 'Import',
            product: newProduct._id,
            quantity: newProduct.stock,
            reason: 'Initial stock creation',
            staff: 'Admin',
        }).save();

        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update an existing product, optionally adding new images
router.put('/:id', upload.array('images', 5), async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        // Handle stock change logging
        const oldStock = product.stock;
        const newStock = req.body.stock !== undefined ? Number(req.body.stock) : undefined;

        // Merge new images if any
        if (req.files && req.files.length) {
            const newImages = req.files.map((f) => f.filename);
            product.images = (product.images || []).concat(newImages).slice(0, 5); // enforce max 5
        }

        // Update other fields
        Object.assign(product, req.body);
        const updatedProduct = await product.save();

        if (newStock !== undefined && oldStock !== newStock) {
            const diff = newStock - oldStock;
            await new InventoryLog({
                actionType: diff > 0 ? 'Import' : 'Export',
                product: updatedProduct._id,
                quantity: Math.abs(diff),
                reason: 'Manual stock adjustment',
                staff: 'Admin',
            }).save();
        }

        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a product and its images
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        // Remove image files from filesystem
        if (product.images && product.images.length) {
            for (const filename of product.images) {
                const filePath = path.join('uploads', filename);
                try {
                    fs.unlinkSync(filePath);
                } catch (e) {
                    // ignore if file does not exist
                }
            }
        }

        await product.deleteOne();
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
