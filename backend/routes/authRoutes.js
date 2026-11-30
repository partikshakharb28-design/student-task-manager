const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { students, generateStudentId } = require('../data/memoryStore');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

function createToken(student) {
  return jwt.sign(
    { id: student.id, email: student.email, fullName: student.fullName },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function sanitizeStudent(student) {
  return {
    id: student.id,
    fullName: student.fullName,
    campus: student.campus,
    email: student.email,
    createdAt: student.createdAt,
  };
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { fullName, campus, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = students.find((s) => s.email === normalizedEmail);

    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newStudent = {
      id: generateStudentId(),
      fullName: fullName ? fullName.trim() : normalizedEmail.split('@')[0],
      campus: campus || 'Stanford University',
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    students.push(newStudent);

    const token = createToken(newStudent);
    return res.status(201).json({
      message: 'Student registered successfully (temporary in-memory storage).',
      token,
      student: sanitizeStudent(newStudent),
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error during registration.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const student = students.find((s) => s.email === normalizedEmail);

    if (!student) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, student.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = createToken(student);
    return res.json({
      message: 'Login successful.',
      token,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error during login.' });
  }
});

// GET /api/auth/me (Protected)
router.get('/me', protect, (req, res) => {
  const student = students.find((s) => s.id === req.student.id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found.' });
  }
  return res.json({ student: sanitizeStudent(student) });
});

module.exports = router;
