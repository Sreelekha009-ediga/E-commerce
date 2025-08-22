const express = require('express');
const { Op } = require('sequelize');
const router = express.Router();
const { Product, Category } = require('../models');
const authenticateToken = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/adminMiddleware');

// Public routes – no authentication needed for product browsing
router.get('/', async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search = '',
            categoryId,
            minPrice,
            maxPrice,
            sortBy = 'createdAt',
            sortOrder = 'DESC'
        } = req.query;

        const offset = (page - 1) * limit;
        const whereClause = {};

        if (search) {
            whereClause[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { description: { [Op.iLike]: `%${search}%` } },
                { sku: { [Op.iLike]: `%${search}%` } }
            ];
        }

        if (categoryId) whereClause.categoryId = categoryId;
        if (minPrice || maxPrice) {
            whereClause.price = {};
            if (minPrice) whereClause.price[Op.gte] = parseFloat(minPrice);
            if (maxPrice) whereClause.price[Op.lte] = parseFloat(maxPrice);
        }

        const orderClause = [[sortBy, sortOrder.toUpperCase()]];
        const { count, rows: products } = await Product.findAndCountAll({
            where: whereClause,
            include: [{ model: Category, as: 'category' }],
            order: orderClause,
            limit: parseInt(limit),
            offset: parseInt(offset)
        });

        res.json({
            products,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(count / limit),
                totalItems: count,
                itemsPerPage: parseInt(limit),
                hasNextPage: page < Math.ceil(count / limit),
                hasPrevPage: page > 1
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ model: Category, as: 'category' }]
        });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Admin-only routes
const adminRouter = express.Router();
adminRouter.use(authenticateToken, requireAdmin);

adminRouter.post('/', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        const productWithCategory = await Product.findByPk(product.id, {
            include: [{ model: Category, as: 'category' }]
        });
        res.status(201).json(productWithCategory);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

adminRouter.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        await product.update(req.body);
        const updatedProduct = await Product.findByPk(req.params.id, {
            include: [{ model: Category, as: 'category' }]
        });
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

adminRouter.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        await product.destroy();
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.use('/admin', adminRouter);

module.exports = router;
