const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const enrollmentRoutes = require('./routes/enrollments');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL ulanish havzasi (o'zingizning parol va bazangizni yozing)
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'edu_platform'
});

// Barcha route'larga bazani uzatish
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Yo'nalishlar (Routes)
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} portida ishga tushdi`);
});
