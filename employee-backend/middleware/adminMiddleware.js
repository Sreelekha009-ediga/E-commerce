const jwt = require('jsonwebtoken');
require('dotenv').config(); 

const SECRET_KEY = process.env.JWT_SECRET || 'Sreelekha';

function requireAdmin(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'Access token missing' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token' });

    // Ensure only admins with @esds.co.in or super admins can pass
    const isEsdsAdmin = user.isAdmin && user.email.endsWith('@esds.co.in');
    if (!isEsdsAdmin && !user.isSuperAdmin) {
      return res.status(403).json({ message: 'Admin access required (esds.co.in only)' });
    }

    req.user = user; 
    next();
  });
}

module.exports = requireAdmin;