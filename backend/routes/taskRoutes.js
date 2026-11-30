const express = require('express');
const { tasks, generateTaskId } = require('../data/memoryStore');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All task routes require a valid JWT token
router.use(protect);

// GET /api/tasks — View all tasks for the logged-in student (with optional filters)
router.get('/', (req, res) => {
  const { status, priority, course, search } = req.query;

  let result = tasks.filter((t) => t.studentId === req.student.id);

  if (status && status !== 'all') {
    result = result.filter((t) => t.status === status);
  }
  if (priority && priority !== 'all') {
    result = result.filter((t) => t.priority.toLowerCase() === priority.toLowerCase());
  }
  if (course && course !== 'all') {
    result = result.filter((t) => t.course.toLowerCase().replace(/\s+/g, '') === course.toLowerCase().replace(/\s+/g, ''));
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.course.toLowerCase().includes(q) ||
        (t.notes && t.notes.toLowerCase().includes(q))
    );
  }

  return res.json({ count: result.length, tasks: result });
});

// GET /api/tasks/:id — View a single task by ID
router.get('/:id', (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id && t.studentId === req.student.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  return res.json({ task });
});

// POST /api/tasks — Add a new task
router.post('/', (req, res) => {
  const {
    title,
    course,
    category,
    dueDate,
    dueTime,
    priority,
    status,
    estimatedHours,
    gradeWeight,
    subtasks,
    notes,
  } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Task title is required.' });
  }

  const normalizedSubtasks = Array.isArray(subtasks)
    ? subtasks.map((st, idx) => ({
        id: st.id || idx + 1,
        label: st.label || st.text || '',
        done: Boolean(st.done),
      }))
    : [];

  const newTask = {
    id: generateTaskId(),
    studentId: req.student.id,
    title: title.trim(),
    course: course || 'CS 301',
    category: category || 'Assignment / Homework',
    dueDate: dueDate || 'Oct 28, 2025',
    dueTime: dueTime || '11:59 PM',
    priority: priority || 'Medium',
    status: status || 'pending',
    estimatedHours: Number(estimatedHours) || 0,
    gradeWeight: Number(gradeWeight) || 0,
    meta: category || 'Course Assignment',
    weightLabel: gradeWeight ? `Weight: ${gradeWeight}% Total Grade` : 'Coursework',
    section: priority === 'Urgent' ? 'overdue' : 'week',
    collaborators: [],
    notes: notes || '',
    subtasks: normalizedSubtasks,
    createdAt: new Date().toISOString(),
  };

  tasks.unshift(newTask);

  return res.status(201).json({
    message: 'Task created successfully (temporary in-memory storage).',
    task: newTask,
  });
});

// PUT /api/tasks/:id — Update an existing task
router.put('/:id', (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id && t.studentId === req.student.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  const existing = tasks[index];
  const updates = req.body;

  const updatedTask = {
    ...existing,
    ...updates,
    id: existing.id,
    studentId: existing.studentId,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updatedTask;

  return res.json({
    message: 'Task updated successfully.',
    task: updatedTask,
  });
});

// DELETE /api/tasks/:id — Delete a task
router.delete('/:id', (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id && t.studentId === req.student.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found.' });
  }

  const [deleted] = tasks.splice(index, 1);

  return res.json({
    message: 'Task deleted successfully.',
    task: deleted,
  });
});

module.exports = router;
