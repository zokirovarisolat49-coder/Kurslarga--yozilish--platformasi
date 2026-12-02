const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Barcha kurslarni ko'rish
router.get('/', async (req, res) => {
  try {
    const [courses] = await req.db.query('SELECT * FROM courses ORDER BY id DESC');
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Kurslarni yuklashda xato', error: err.message });
  }
});

// Yangi kurs qo'shish (Admin)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { title, description, image } = req.body;
  try {
    const courseImg = image || 'img/frontend.jpg';
    const [result] = await req.db.query(
      'INSERT INTO courses (title, description, image) VALUES (?, ?, ?)',
      [title, description, courseImg]
    );
    res.status(201).json({ id: result.insertId, title, description, image: courseImg });
  } catch (err) {
    res.status(500).json({ message: 'Kurs qo‘shishda xato', error: err.message });
  }
});

module.exports = router;
