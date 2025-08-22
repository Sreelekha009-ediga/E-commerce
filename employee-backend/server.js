const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config(); // Load .env

// Models
const User = require('./models/user');
const Employee = require('./models/employee');
const { Category, Product } = require('./models');

// DB
const sequelize = require('./config/db');

// Routes
const employeeRoutes = require('./routes/employeeRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');

// Middleware
// CORS - relaxed for local development to avoid preflight/login issues
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl) and common local dev hosts
    if (!origin) return callback(null, true);
    const allowed = [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:5174',
      'http://127.0.0.1:5174'
    ];
    if (allowed.includes(origin)) return callback(null, true);
    return callback(null, true); // fallback: allow during development
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// DB Connection + Sync
sequelize.authenticate()
  .then(() => {
    console.log('✅ Connected to PostgreSQL successfully.');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ Tables synced.');
  })
  .catch((err) => {
    console.error('❌ Unable to connect to the database:', err);
  });

// Routes
console.log('Mounting /employees routes');
app.use('/employees', employeeRoutes);
console.log('Mounted /employees');

console.log('Mounting /auth routes');
app.use('/auth', authRoutes);
console.log('Mounted /auth');

console.log('Mounting /admin routes');
app.use('/admin', adminRoutes);
console.log('Mounted /admin');

console.log('Mounting /categories routes');
app.use('/categories', categoryRoutes);
console.log('Mounted /categories');

console.log('Mounting /products routes');
app.use('/products', productRoutes);
console.log('Mounted /products');

// Root
app.get('/', (req, res) => {
  res.send('Employee API is running with PostgreSQL & Sequelize!');
});

// Start Server
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
