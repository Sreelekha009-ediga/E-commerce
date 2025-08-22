const express = require('express');
const router = express.Router();
const User = require('../models/user');
const requireAdmin = require('../middleware/adminMiddleware');
const bcrypt = require('bcrypt');

// All routes in this file are protected by the admin middleware
router.use(requireAdmin);

// Get all users
router.get('/users', async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'email', 'isAdmin', 'createdAt', 'updatedAt']
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get user by ID
router.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: ['id', 'email', 'isAdmin', 'createdAt', 'updatedAt']
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update user
router.put('/users/:id', async (req, res) => {
    const { email, isAdmin } = req.body;
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        // Update fields
        if (email) user.email = email;
        if (isAdmin !== undefined) user.isAdmin = isAdmin;
        
        await user.save();
        res.json({ message: 'User updated successfully', user: {
            id: user.id,
            email: user.email,
            isAdmin: user.isAdmin,
            updatedAt: user.updatedAt
        }});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Reset user password
router.put('/users/:id/reset-password', async (req, res) => {
    const { newPassword } = req.body;
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        // Hash and update password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        
        await user.save();
        res.json({ message: 'Password reset successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete user
router.delete('/users/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        // Prevent deleting yourself
        if (user.id === req.user.id) {
            return res.status(400).json({ message: 'Cannot delete your own account' });
        }
        
        await user.destroy();
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;