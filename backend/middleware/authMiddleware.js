const jwt = require('jsonwebtoken');
const verifyToken = (req, res, next) => { const t = req.headers['authorization']?.split(' ')[1]; if (!t) return res.status(401).json({ message: 'Token yoq' }); try { req.user = jwt.verify(t, process.env.JWT_SECRET || 'secret2026'); next(); } catch { res.status(403).json({ message: 'Xato token' }); } };
const isAdmin = (req, res, next) => req.user?.role === 'admin' ? next() : res.status(403).json({ message: 'Admin emas' });
module.exports = { verifyToken, isAdmin };
