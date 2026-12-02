const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Kursga yozilish (Talaba)
router.post('/', verifyToken, async (req, res) => {
  const { course_id } = req.body;
  const user_id = req.user.id;
  try {
    await req.db.query(
      'INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)',
      [user_id, course_id]
    );
    res.status(201).json({ message: 'Kursga muvaffaqiyatli yozildingiz!' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Siz bu kursga allaqachon yozilgansiz' });
    }
    res.status(500).json({ message: 'Xatolik yuz berdi', error: err.message });
  }
});

// Talabaning o'z kurslari (Dashboard)
router.get('/my', verifyToken, async (req, res) => {
  try {
    const [rows] = await req.db.query(
      `SELECT c.id, c.title, c.description, c.image, e.enrolled_at
       FROM enrollments e
       JOIN courses c ON e.course_id = c.id
       WHERE e.user_id = ?`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Xatolik yuz berdi', error: err.message });
  }
});

// Barcha yozilgan talabalar ro'yxati (Admin)
router.get('/all', verifyToken, isAdmin, async (req, res) => {
  try {
    const [rows] = await req.db.query(
      `SELECT e.id, u.name AS student_name, u.email, c.title AS course_title, e.enrolled_at
       FROM enrollments e
       JOIN users u ON e.user_id = u.id
       JOIN courses c ON e.course_id = c.id
       ORDER BY e.enrolled_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Xatolik yuz berdi', error: err.message });
  }
});

module.exports = router;
