const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const authenticateToken = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/adminMiddleware');
const requireSuperAdmin = require('../middleware/superAdminMiddleware');
require('dotenv').config();

const SECRET_KEY = process.env.JWT_SECRET || 'Sreelekha';
const ADMIN_DOMAIN = 'esds.co.in';

// ---------- Helpers ----------
function isEsds(email = '') {
  return email.toLowerCase().endsWith(`@${ADMIN_DOMAIN}`);
}

function signUser(user) {
  return jwt.sign(
    { id: user.id, email: user.email, isAdmin: user.isAdmin, isSuperAdmin: user.isSuperAdmin },
    SECRET_KEY,
    { expiresIn: '2h' }
  );
}

// ---------- Public: User Signup ----------
router.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  try {
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    // Normal user signup cannot self-mark as admin
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashed, isAdmin: false, isSuperAdmin: false });
    res.status(201).json({ message: 'User created successfully' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ---------- Public: Login ----------
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Extra check: if user is admin/super-admin, must be @esds.co.in
    if ((user.isAdmin || user.isSuperAdmin) && !isEsds(user.email)) {
      return res.status(403).json({ message: 'Admin/Super Admin must use an esds.co.in email' });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    const token = signUser(user);
    res.json({ token, isAdmin: user.isAdmin, isSuperAdmin: user.isSuperAdmin });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ---------- Introspection ----------
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['id','email','isAdmin','isSuperAdmin'] });
    res.json(user);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ---------- “Logout” (client just discards token) ----------
router.post('/logout', (req, res) => {
  // With stateless JWT there is no server action; client deletes token.
  res.json({ message: 'Logged out (client should delete token).' });
});

// ---------- One-time Setup: Create initial SUPER ADMIN ----------
router.post('/setup/super-admin', async (req, res) => {
  const { email, password, setupKey } = req.body;
  const validKey = process.env.SUPER_ADMIN_SETUP_KEY || 'superkey123';

  if (setupKey !== validKey) return res.status(403).json({ message: 'Invalid setup key' });
  if (!isEsds(email)) return res.status(400).json({ message: 'Super Admin must be esds.co.in' });

  try {
    const exists = await User.findOne({ where: { isSuperAdmin: true } });
    if (exists) return res.status(400).json({ message: 'Super Admin already exists' });

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashed, isAdmin: true, isSuperAdmin: true });
    res.status(201).json({ message: 'Super Admin created successfully' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ---------- Setup: Create initial ADMIN (allowed once OR by Super Admin) ----------
// ---------- Setup: Create Admin (can be used multiple times) ----------
router.post('/setup/admin', async (req, res) => {
  const { email, password, setupKey } = req.body;
  const validKey = process.env.ADMIN_SETUP_KEY || 'sree009';
  if (setupKey !== validKey) return res.status(403).json({ message: 'Invalid setup key' });
  if (!isEsds(email)) return res.status(400).json({ message: 'Admin must be esds.co.in' });

  try {
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashed, isAdmin: true, isSuperAdmin: false });
    res.status(201).json({ message: 'Admin created successfully' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});


// ---------- Super Admin: create new Admins any time ----------
router.post('/admin/create', authenticateToken, requireSuperAdmin, async (req, res) => {
  const { email, password } = req.body;
  if (!isEsds(email)) return res.status(400).json({ message: 'Admin must be esds.co.in' });

  try {
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashed, isAdmin: true, isSuperAdmin: false });
    res.status(201).json({ message: 'Admin user created successfully' });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ---------- Super Admin: promote/demote ----------
router.post('/admin/promote', authenticateToken, requireSuperAdmin, async (req, res) => {
  const { userId } = req.body;
  const u = await User.findByPk(userId);
  if (!u) return res.status(404).json({ message: 'User not found' });
  u.isAdmin = true; await u.save();
  res.json({ message: 'Promoted to Admin.' });
});

router.post('/admin/demote', authenticateToken, requireSuperAdmin, async (req, res) => {
  const { userId } = req.body;
  const u = await User.findByPk(userId);
  if (!u) return res.status(404).json({ message: 'User not found' });
  if (u.isSuperAdmin) return res.status(400).json({ message: 'Cannot demote Super Admin.' });
  u.isAdmin = false; await u.save();
  res.json({ message: 'Demoted from Admin.' });
});

module.exports = router;
