const jwt = require('jsonwebtoken');

const JWT_SECRET = 'edu_platform_secret_key_2026';

function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Tizimga kirish talab qilinadi' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token yaroqsiz yoki muddati tugagan' });
    }
    req.user = user;
    next();
  });
}

function isAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Faqat adminlar uchun ruxsat etilgan' });
  }
  next();
}

module.exports = { verifyToken, isAdmin, JWT_SECRET };
