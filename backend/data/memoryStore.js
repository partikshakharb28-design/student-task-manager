const bcrypt = require('bcryptjs');

/**
 * TEMPORARY IN-MEMORY DATA STORE
 * -------------------------------------------------------------------------
 * NOTE: This data lives only in server RAM for testing purposes.
 * Any new students or tasks created will be reset whenever the server restarts.
 * Replace this module with Mongoose models when connecting MongoDB.
 */

// Pre-seeded demo student matching the Login page's "Quick Demo Access"
// Password: Quantum#Math2025!
const demoPasswordHash = bcrypt.hashSync('Quantum#Math2025!', 10);

const students = [
  {
    id: 'student-1',
    fullName: 'Alex Chen',
    campus: 'Stanford University',
    email: 'alex.chen@stanford.edu',
    passwordHash: demoPasswordHash,
    createdAt: new Date().toISOString(),
  },
];

// Pre-seeded sample tasks matching the frontend UI
const tasks = [
  {
    id: '1',
    studentId: 'student-1',
    title: 'Distributed Systems Lab 3: Raft Consensus Algorithm',
    course: 'CS 301',
    category: 'Lab Report',
    dueDate: 'Today, 5:00 PM (4h left)',
    dueTime: '5:00 PM',
    priority: 'Urgent',
    status: 'inprogress',
    estimatedHours: 12.0,
    gradeWeight: 15,
    meta: 'GitHub Classroom Submission',
    weightLabel: 'Weight: 15% Total Grade',
    section: 'overdue',
    collaborators: ['ML', 'AK', '+1'],
    notes: 'Professor Miller stressed zero network partition latency assumptions. Submit as tar.gz containing raft.go and test logs.',
    subtasks: [
      { id: 1, label: 'Part 1A: Setup Raft state struct and timer loops', done: true },
      { id: 2, label: 'Part 1B: Implement RequestVote RPC and candidate elections', done: true },
      { id: 3, label: 'Part 2A: Implement AppendEntries RPC and heartbeat ticker', done: true },
      { id: 4, label: 'Part 2B: Run election safety tests (20 runs passed)', done: true },
      { id: 5, label: 'Part 3: Test network partition recovery & leader re-election', done: false },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    studentId: 'student-1',
    title: 'Linear Algebra Problem Set 5: Eigenvalues & SVD',
    course: 'MATH 215',
    category: 'Assignment / Homework',
    dueDate: 'Tonight, 11:59 PM',
    dueTime: '11:59 PM',
    priority: 'Urgent',
    status: 'inprogress',
    estimatedHours: 5.0,
    gradeWeight: 10,
    meta: 'p-set-5-svd-matrices.pdf',
    weightLabel: 'Prof. Vasquez Office Hours: 3-5 PM',
    section: 'overdue',
    collaborators: [],
    notes: 'Problems 1-8 written proofs; LaTeX submission required.',
    subtasks: [
      { id: 1, label: 'Derive symmetric matrix diagonalization proof', done: true },
      { id: 2, label: 'Solve SVD decomposition exercises 1-4', done: true },
      { id: 3, label: 'Solve SVD decomposition exercises 5-8', done: false },
      { id: 4, label: 'Compile LaTeX PDF and verify formatting', done: false },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    studentId: 'student-1',
    title: 'Bioinformatics DNA Sequence Alignment Code',
    course: 'BIO 110',
    category: 'Lab Report',
    dueDate: 'Due Thursday, Oct 24',
    dueTime: '11:59 PM',
    priority: 'Medium',
    status: 'pending',
    estimatedHours: 4.0,
    gradeWeight: 10,
    meta: 'Needleman-Wunsch Implementation in Python',
    weightLabel: 'Lab Module 4',
    section: 'week',
    collaborators: [],
    notes: 'Validate alignment scoring matrix against sample FASTA datasets.',
    subtasks: [
      { id: 1, label: 'Implement scoring matrix initialization', done: false },
      { id: 2, label: 'Implement traceback step', done: false },
      { id: 3, label: 'Run unit tests on test FASTA files', done: false },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    studentId: 'student-1',
    title: 'Technical Writing: Peer Review Memo',
    course: 'ENG 102',
    category: 'Assignment / Homework',
    dueDate: 'Due Friday, Oct 25',
    dueTime: '11:59 PM',
    priority: 'Low',
    status: 'pending',
    estimatedHours: 2.0,
    gradeWeight: 5,
    meta: 'Critique partner proposal drafts',
    weightLabel: 'Rubric #2 Attached',
    section: 'week',
    collaborators: [],
    notes: 'Focus on clarity, thesis alignment, and citation accuracy.',
    subtasks: [
      { id: 1, label: 'Read partner draft and annotate comments', done: true },
      { id: 2, label: 'Write 500-word structured review memo', done: false },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    studentId: 'student-1',
    title: 'CS 301 Midterm Prep: Distributed RPC Review',
    course: 'CS 301',
    category: 'Exam / Quiz',
    dueDate: 'Due Saturday, Oct 26',
    dueTime: '2:00 PM',
    priority: 'High',
    status: 'inprogress',
    estimatedHours: 6.0,
    gradeWeight: 25,
    meta: 'Chapters 3-6 Lecture Slides & Practice Exam',
    weightLabel: 'Room Baker Hall 104',
    section: 'week',
    collaborators: [],
    notes: 'Review RPC failure semantics: at-least-once vs at-most-once.',
    subtasks: [
      { id: 1, label: 'Review Chapter 3 & 4 slides', done: true },
      { id: 2, label: 'Review Chapter 5 & 6 slides', done: false },
      { id: 3, label: 'Complete 2023 practice midterm', done: false },
      { id: 4, label: 'Check solutions with study pod', done: false },
    ],
    createdAt: new Date().toISOString(),
  },
];

let nextStudentId = 2;
let nextTaskId = 6;

function generateStudentId() {
  return `student-${nextStudentId++}`;
}

function generateTaskId() {
  return String(nextTaskId++);
}

module.exports = {
  students,
  tasks,
  generateStudentId,
  generateTaskId,
};
