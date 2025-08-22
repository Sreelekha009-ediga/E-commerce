const jwt = require('jsonwebtoken');
require('dotenv').config(); // Load .env

const SECRET_KEY = process.env.JWT_SECRET || 'Sreelekha';

function requireSuperAdmin(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'Access token missing' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });
    
    // Check if user is super admin
    if (!user.isSuperAdmin) {
      return res.status(403).json({ message: 'Super Admin access required' });
    }

    req.user = user; // Add user info to request
    next();
  });
}

module.exports = requireSuperAdmin;