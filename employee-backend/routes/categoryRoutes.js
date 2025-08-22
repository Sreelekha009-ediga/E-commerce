const express = require('express');
const { Op } = require('sequelize');
const router = express.Router();
const { Category, Product } = require('../models');
const authenticateToken = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/adminMiddleware');

// Public GET routes
router.get('/', async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search = '',
            sortBy = 'name',
            sortOrder = 'ASC'
        } = req.query;

        const offset = (page - 1) * limit;
        const whereClause = {};

        if (search) {
            whereClause[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { description: { [Op.iLike]: `%${search}%` } }
            ];
        }

        const { count, rows: categories } = await Category.findAndCountAll({
            where: whereClause,
            order: [[sortBy, sortOrder.toUpperCase()]],
            limit: parseInt(limit),
            offset: parseInt(offset),
            include: [{ model: Product, as: 'products', attributes: ['id'] }]
        });

        const categoriesWithCount = categories.map(c => ({
            ...c.toJSON(),
            productCount: c.products ? c.products.length : 0
        }));

        res.json({
            categories: categoriesWithCount,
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
        const category = await Category.findByPk(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id/products', async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id, {
            include: [{ model: Product, as: 'products' }]
        });
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.json(category.products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Admin-only routes
const adminRouter = express.Router();
adminRouter.use(authenticateToken, requireAdmin);

adminRouter.post('/', async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

adminRouter.put('/:id', async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });
        await category.update(req.body);
        res.json(category);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

adminRouter.delete('/:id', async (req, res) => {
    try {
        const category = await Category.findByPk(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });
        await category.destroy();
        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.use('/admin', adminRouter);

module.exports = router;
