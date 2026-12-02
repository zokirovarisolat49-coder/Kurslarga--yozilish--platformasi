const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/authMiddleware');

const router = express.Router();

// Ro'yxatdan o'tish
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const [existing] = await req.db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Bu email allaqachon ro‘yxatdan o‘tgan' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await req.db.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    res.status(201).json({ message: 'Muvaffaqiyatli ro‘yxatdan o‘tdingiz!' });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi', error: err.message });
  }
});

// Tizimga kirish
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [users] = await req.db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(400).json({ message: 'Email yoki parol noto‘g‘ri' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email yoki parol noto‘g‘ri' });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server xatosi', error: err.message });
  }
});

module.exports = router;
