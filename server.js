// IMPORT REQUIRED PACKAGES
const express = require('express');
const cors = require('cors');
const fs = require('fs');

// CREATE EXPRESS APP
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// FILE PATHS
const STUDENTS_FILE = 'students.json';
const ATTENDANCE_FILE = 'attendance.json';

// CREATE attendance.json IF IT DOES NOT EXIST
if (!fs.existsSync(ATTENDANCE_FILE)) {
  fs.writeFileSync(ATTENDANCE_FILE, JSON.stringify([]));
}

// =======================
// ROUTES
// =======================

// TEST ROUTE (IMPORTANT)
app.get('/', (req, res) => {
  res.send('Attendance backend is running ✅');
});

// GET STUDENT BY ID
app.get('/student/:id', (req, res) => {
  const students = JSON.parse(fs.readFileSync(STUDENTS_FILE));
  const student = students.find(s => s.id === req.params.id);
  res.json(student || {});
});

// SAVE ATTENDANCE
app.post('/attendance', (req, res) => {
  const attendance = JSON.parse(fs.readFileSync(ATTENDANCE_FILE));

  attendance.push({
    course: req.body.course,
    id: req.body.id,
    name: req.body.name,
    session: req.body.session,
    time: new Date().toLocaleString()
  });

  fs.writeFileSync(ATTENDANCE_FILE, JSON.stringify(attendance, null, 2));

  res.json({ message: 'Attendance saved successfully' });
});

// =======================
// START SERVER
// =======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// Simple admin login
const ADMIN = { username: 'admin', password: 'admin123' };


app.post('/admin/login', (req, res) => {
const { username, password } = req.body;


if (username === ADMIN.username && password === ADMIN.password) {
res.json({ success: true });
} else {
res.status(401).json({ success: false });
}
});


// Admin fetch all attendance
app.get('/admin/attendance', (req, res) => {
const data = JSON.parse(fs.readFileSync(ATTENDANCE));
res.json(data);
});