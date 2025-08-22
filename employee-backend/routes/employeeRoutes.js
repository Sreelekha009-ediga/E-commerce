const express = require('express');
const router = express.Router();
const Employee = require('../models/employee');
const authenticateToken = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/adminMiddleware');

// All employee routes require auth + admin/super-admin
router.use(authenticateToken, requireAdmin);

// Create
router.post('/', async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.findAll();
    res.json(employees);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const emp = await Employee.findByPk(req.params.id);
    if (!emp) return res.status(404).json({ error: 'Employee not found' });
    await emp.update(req.body);
    res.json(emp);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  const emp = await Employee.findByPk(req.params.id);
  if (!emp) return res.status(404).json({ error: 'Employee not found' });
  await emp.destroy();
  res.json({ message: 'Employee deleted' });
});

module.exports = router;
