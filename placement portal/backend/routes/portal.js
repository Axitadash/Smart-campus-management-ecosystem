import express from 'express';
import pool from '../db.js';

const router = express.Router();

// ==========================================
// 1. Student Profiles
// ==========================================
router.get('/profile/:roll', async (req, res) => {
  try {
    const { roll } = req.params;
    const [rows] = await pool.query('SELECT * FROM students WHERE roll_number = ?', [roll]);
    
    if (rows.length === 0) {
      // Create a default student profile if roll is not found
      const defaultProfile = {
        roll_number: roll,
        name: "Student Candidate",
        department: "Computer Science",
        gpa: 8.50,
        academic_year: "2025-2026",
        semester: "6",
        classes_attended: 85,
        classes_held: 100,
        email: `${roll.toLowerCase()}@pmec.ac.in`,
        password: "pmec123"
      };

      await pool.query(
        `INSERT INTO students (roll_number, name, department, gpa, academic_year, semester, classes_attended, classes_held, email, password) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          defaultProfile.roll_number, defaultProfile.name, defaultProfile.department,
          defaultProfile.gpa, defaultProfile.academic_year, defaultProfile.semester,
          defaultProfile.classes_attended, defaultProfile.classes_held, defaultProfile.email, defaultProfile.password
        ]
      );
      
      await pool.query(
        `INSERT INTO users (username, password, email, role_id) 
         VALUES (?, ?, ?, (SELECT id FROM roles WHERE name = 'Student' LIMIT 1))
         ON DUPLICATE KEY UPDATE email = VALUES(email)`,
        [defaultProfile.roll_number, defaultProfile.password, defaultProfile.email]
      );
      
      return res.json({
        ...defaultProfile,
        eligible: true,
        profileComplete: 15
      });
    }

    const s = rows[0];
    res.json({
      roll: s.roll_number,
      name: s.name,
      email: s.email,
      branch: s.department,
      cgpa: s.gpa,
      backlogs: s.backlogs || 0,
      attendance: `${s.classes_attended}%`,
      eligible: s.placement_status !== 'Unplaced' ? true : (s.backlogs === 0 && s.gpa >= 6.5),
      profileComplete: s.resume_uploaded ? 90 : 15
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error retrieving user profile' });
  }
});

router.post('/profile', async (req, res) => {
  try {
    const { roll, name, email, branch, cgpa, backlogs, attendance } = req.body;
    
    const attendPct = parseInt(attendance) || 85;
    const cleanCgpa = parseFloat(cgpa) || 8.50;

    await pool.query(
      `UPDATE students 
       SET name = ?, email = ?, department = ?, gpa = ?, backlogs = ?, classes_attended = ?
       WHERE roll_number = ?`,
      [name, email, branch, cleanCgpa, parseInt(backlogs) || 0, attendPct, roll]
    );

    res.json({ success: true, message: 'Profile updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error saving user profile' });
  }
});

// ==========================================
// 2. Resume Data
// ==========================================
router.get('/resume-data/:roll', async (req, res) => {
  try {
    const { roll } = req.params;
    const [rows] = await pool.query('SELECT * FROM resume_data WHERE student_roll = ?', [roll]);
    
    if (rows.length === 0) {
      const [studentRows] = await pool.query('SELECT * FROM students WHERE roll_number = ?', [roll]);
      const s = studentRows[0] || {};
      
      return res.json({
        name: s.name || '',
        email: s.email || '',
        phone: '',
        address: '',
        linkedin: '',
        github: '',
        portfolio: '',
        degree: 'B.Tech',
        college: 'Parala Maharaja Engineering College, Berhampur',
        cgpa: s.gpa ? `${s.gpa} / 10.0` : '',
        skills: '',
        experience: '',
        projects: '',
        certifications: ''
      });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error retrieving resume data' });
  }
});

router.post('/resume-data', async (req, res) => {
  try {
    const {
      student_roll, name, email, phone, address, linkedin, github, portfolio,
      degree, college, cgpa, skills, experience, projects, certifications
    } = req.body;

    const [rows] = await pool.query('SELECT * FROM resume_data WHERE student_roll = ?', [student_roll]);

    if (rows.length === 0) {
      await pool.query(
        `INSERT INTO resume_data (student_roll, name, email, phone, address, linkedin, github, portfolio, degree, college, cgpa, skills, experience, projects, certifications)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [student_roll, name, email, phone, address, linkedin, github, portfolio, degree, college, cgpa, skills, experience, projects, certifications]
      );
    } else {
      await pool.query(
        `UPDATE resume_data 
         SET name = ?, email = ?, phone = ?, address = ?, linkedin = ?, github = ?, portfolio = ?, degree = ?, college = ?, cgpa = ?, skills = ?, experience = ?, projects = ?, certifications = ?
         WHERE student_roll = ?`,
        [name, email, phone, address, linkedin, github, portfolio, degree, college, cgpa, skills, experience, projects, certifications, student_roll]
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error saving resume details' });
  }
});

// ==========================================
// 3. Resumes Roster
// ==========================================
router.get('/resumes/:roll', async (req, res) => {
  try {
    const { roll } = req.params;
    const [rows] = await pool.query('SELECT * FROM resumes WHERE student_roll = ? ORDER BY uploaded_at DESC', [roll]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading resumes' });
  }
});

router.post('/resumes', async (req, res) => {
  try {
    const { student_roll, name, size } = req.body;
    const id = "res-" + Date.now();
    
    await pool.query(
      'INSERT INTO resumes (id, student_roll, name, size) VALUES (?, ?, ?, ?)',
      [id, student_roll, name, size]
    );

    // Update students table status
    await pool.query(
      'UPDATE students SET resume_uploaded = 1, resume_completion = 90 WHERE roll_number = ?',
      [student_roll]
    );

    res.json({ id, name, size, uploaded_at: new Date().toISOString() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error uploading resume' });
  }
});

router.delete('/resumes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM resumes WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error deleting resume' });
  }
});

// ==========================================
// 4. Certificates
// ==========================================
router.get('/certificates/:roll', async (req, res) => {
  try {
    const { roll } = req.params;
    const [rows] = await pool.query('SELECT * FROM certificates WHERE student_roll = ? ORDER BY date DESC', [roll]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading certificates' });
  }
});

router.post('/certificates', async (req, res) => {
  try {
    const { student_roll, name, issuer, category } = req.body;
    const id = "cert-" + Date.now();

    await pool.query(
      'INSERT INTO certificates (id, student_roll, name, issuer, category) VALUES (?, ?, ?, ?, ?)',
      [id, student_roll, name, issuer, category]
    );

    res.json({ id, name, issuer, category, date: new Date().toISOString() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error adding certificate' });
  }
});

router.delete('/certificates/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM certificates WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error deleting certificate' });
  }
});

// ==========================================
// 5. Jobs & Applications
// ==========================================
router.get('/jobs', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM jobs ORDER BY deadline ASC');
    const parsedJobs = rows.map(j => ({
      ...j,
      requirements: typeof j.requirements === 'string' ? JSON.parse(j.requirements) : j.requirements
    }));
    res.json(parsedJobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading jobs' });
  }
});

router.post('/jobs', async (req, res) => {
  try {
    const jobData = req.body;
    const id = "job-" + Date.now();

    await pool.query(
      `INSERT INTO jobs (id, title, company, logo_color, logo_text, location, type, salary, department, eligibility, deadline, description, requirements) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, jobData.title, jobData.company, jobData.logoColor || "linear-gradient(135deg, #1d4ed8 0%, #06b6d4 100%)",
        jobData.logoText || jobData.company.charAt(0).toUpperCase(), jobData.location, jobData.type, jobData.salary,
        jobData.department, jobData.eligibility || "CGPA >= 6.5", jobData.deadline || "2026-07-20",
        jobData.description, JSON.stringify(jobData.requirements || [])
      ]
    );

    res.json({ id, ...jobData, postedAt: "Just now" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error saving job' });
  }
});

router.delete('/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM jobs WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error deleting job' });
  }
});

router.get('/applications', async (req, res) => {
  try {
    const [apps] = await pool.query(`
      SELECT a.*, j.title as jobTitle, j.company, s.name as studentName, s.email as studentEmail, r.name as resumeName
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      JOIN students s ON a.student_roll = s.roll_number
      LEFT JOIN resumes r ON a.resume_id = r.id
      ORDER BY a.applied_at DESC
    `);

    // Load timelines for all apps
    const results = [];
    for (const app of apps) {
      const [timeline] = await pool.query('SELECT status, date, comment FROM application_timeline WHERE application_id = ? ORDER BY date ASC', [app.id]);
      results.push({
        id: app.id,
        jobId: app.job_id,
        jobTitle: app.jobTitle,
        company: app.company,
        studentName: app.studentName,
        studentEmail: app.studentEmail,
        resumeId: app.resume_id,
        resumeName: app.resumeName || 'None',
        appliedAt: app.applied_at,
        status: app.status,
        timeline: timeline
      });
    }

    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading applications' });
  }
});

router.post('/applications', async (req, res) => {
  try {
    const { jobId, student_roll, resumeId } = req.body;
    
    // Check if application already exists
    const [existing] = await pool.query('SELECT id FROM applications WHERE job_id = ? AND student_roll = ?', [jobId, student_roll]);
    if (existing.length > 0) {
      return res.json({ id: existing[0].id });
    }

    const id = "app-" + Date.now();
    await pool.query(
      'INSERT INTO applications (id, job_id, student_roll, resume_id, status) VALUES (?, ?, ?, ?, ?)',
      [id, jobId, student_roll, resumeId, 'Applied']
    );

    // Seed timeline
    await pool.query(
      'INSERT INTO application_timeline (application_id, status, comment) VALUES (?, ?, ?)',
      [id, 'Applied', 'Application submitted successfully.']
    );

    res.json({ success: true, id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error creating application' });
  }
});

router.post('/applications/status', async (req, res) => {
  try {
    const { appId, status, comment } = req.body;
    
    await pool.query(
      'UPDATE applications SET status = ? WHERE id = ?',
      [status, appId]
    );

    let defaultComment = comment;
    if (!defaultComment) {
      switch (status) {
        case "Screening": defaultComment = "Resume is under review by recruiter."; break;
        case "Interviewing": defaultComment = "Interviews scheduled or in progress."; break;
        case "Offer Extended": defaultComment = "Congratulations! An official offer has been extended."; break;
        case "Rejected": defaultComment = "Application has been closed."; break;
        default: defaultComment = `Status updated to ${status}.`;
      }
    }

    await pool.query(
      'INSERT INTO application_timeline (application_id, status, comment) VALUES (?, ?, ?)',
      [appId, status, defaultComment]
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating status' });
  }
});

// ==========================================
// 6. Notices & Events
// ==========================================
router.get('/notices', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM notices ORDER BY date DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading notices' });
  }
});

router.post('/notices', async (req, res) => {
  try {
    const { title, text, type } = req.body;
    const id = "not-" + Date.now();

    await pool.query(
      'INSERT INTO notices (id, title, text, type) VALUES (?, ?, ?, ?)',
      [id, title, text, type || 'drive']
    );

    res.json({ id, title, text, type, date: new Date().toISOString() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error creating notice' });
  }
});

router.get('/events', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM events ORDER BY date ASC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading events' });
  }
});

router.post('/events', async (req, res) => {
  try {
    const { title, date, time, venue, eligibility, seats } = req.body;
    const id = "ev-" + Date.now();

    await pool.query(
      'INSERT INTO events (id, title, date, time, venue, eligibility, seats, deadline) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, title, date, time, venue, eligibility, parseInt(seats) || 60, date]
    );

    res.json({ id, title, date, time, venue, eligibility, seats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error creating event' });
  }
});

// ==========================================
// 7. Student Forum Threads
// ==========================================
router.get('/forum', async (req, res) => {
  try {
    const [threads] = await pool.query('SELECT * FROM forum_threads ORDER BY date DESC');
    const result = [];

    for (const t of threads) {
      const [replies] = await pool.query('SELECT author, content, date FROM forum_replies WHERE thread_id = ? ORDER BY date ASC', [t.id]);
      result.push({
        ...t,
        replies
      });
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading forum threads' });
  }
});

router.post('/forum', async (req, res) => {
  try {
    const { title, content, author } = req.body;
    const id = "th-" + Date.now();

    await pool.query(
      'INSERT INTO forum_threads (id, title, author, content, likes) VALUES (?, ?, ?, ?, ?)',
      [id, title, author || 'Alex Mercer', content, 0]
    );

    res.json({ id, title, author, content, date: new Date().toISOString(), likes: 0, replies: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error posting thread' });
  }
});

router.post('/forum/reply', async (req, res) => {
  try {
    const { threadId, content, author } = req.body;
    await pool.query(
      'INSERT INTO forum_replies (thread_id, author, content) VALUES (?, ?, ?)',
      [threadId, author || 'Alex Mercer', content]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error posting reply' });
  }
});

router.post('/forum/like/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('UPDATE forum_threads SET likes = likes + 1 WHERE id = ?', [id]);
    const [rows] = await pool.query('SELECT likes FROM forum_threads WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error liking thread' });
  }
});

// ==========================================
// 8. Company Reviews
// ==========================================
router.get('/reviews', async (req, res) => {
  try {
    const { company } = req.query;
    let query = 'SELECT * FROM company_reviews';
    const params = [];
    if (company) {
      query += ' WHERE LOWER(company) = LOWER(?)';
      params.push(company);
    }
    query += ' ORDER BY date DESC';

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading reviews' });
  }
});

router.post('/reviews', async (req, res) => {
  try {
    const { company, rating, text, author } = req.body;
    const id = "rev-" + Date.now();

    await pool.query(
      'INSERT INTO company_reviews (id, company, author, rating, text) VALUES (?, ?, ?, ?, ?)',
      [id, company, author || 'Alex Mercer', parseInt(rating) || 5, text]
    );

    res.json({ id, company, author, rating, text, date: new Date().toISOString() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error posting review' });
  }
});

// ==========================================
// 9. Prep MCQ Tests
// ==========================================
router.get('/prep-mcq', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM prep_mcqs');
    const parsed = rows.map(r => ({
      ...r,
      options: typeof r.options === 'string' ? JSON.parse(r.options) : r.options
    }));
    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading prep questions' });
  }
});

// ==========================================
// 10. Student CRUD (Roster Console)
// ==========================================
router.get('/students', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM students ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading student database' });
  }
});

router.post('/students', async (req, res) => {
  try {
    const { roll, name, email, branch, cgpa, backlogs, attendance, status } = req.body;
    
    // Check if student exists
    const [existing] = await pool.query('SELECT id FROM students WHERE roll_number = ?', [roll]);
    
    const cleanAttendance = parseInt(attendance) || 85;
    const cleanCgpa = parseFloat(cgpa) || 8.5;
    let cleanStatus = 'Unplaced';
    if (status === 'Placed' || status === 'Unplaced' || status === 'In-Progress') {
      cleanStatus = status;
    }

    if (existing.length > 0) {
      await pool.query(
        `UPDATE students 
         SET name = ?, email = ?, department = ?, gpa = ?, classes_attended = ?, placement_status = ?, online_registered = 1
         WHERE roll_number = ?`,
        [name, email, branch, cleanCgpa, cleanAttendance, cleanStatus, roll]
      );
      
      await pool.query(
        `UPDATE users SET email = ? WHERE username = ?`,
        [email, roll]
      );
    } else {
      const grades = JSON.stringify({ DAA: 9, CD: 8, SE: 9, OT: 8 });
      const feeDetails = JSON.stringify({ total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-1092" }] });
      const uploadedDocs = JSON.stringify([{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }]);
      
      await pool.query(
        `INSERT INTO students (roll_number, name, department, gpa, academic_year, semester, classes_attended, classes_held, email, password, placement_status, grades, fee_details, uploaded_docs, online_registered) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [
          roll, name, branch || 'Computer Science', cleanCgpa, '2025-2026', '6',
          cleanAttendance, 100, email || `${roll.toLowerCase()}@pmec.ac.in`, 'pmec123', cleanStatus,
          grades, feeDetails, uploadedDocs
        ]
      );

      await pool.query(
        `INSERT INTO users (username, password, email, role_id) 
         VALUES (?, ?, ?, (SELECT id FROM roles WHERE name = 'Student' LIMIT 1))
         ON DUPLICATE KEY UPDATE email = VALUES(email)`,
        [roll, 'pmec123', email || `${roll.toLowerCase()}@pmec.ac.in`]
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error saving student record' });
  }
});

router.delete('/students/:roll', async (req, res) => {
  try {
    const { roll } = req.params;
    await pool.query('DELETE FROM students WHERE roll_number = ?', [roll]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error deleting student record' });
  }
});

router.post('/students/eligibility', async (req, res) => {
  try {
    const { roll, currentStatus } = req.body;
    const nextStatus = currentStatus ? 'Unplaced' : 'In-Progress'; // Toggle placement flag
    await pool.query(
      'UPDATE students SET placement_status = ? WHERE roll_number = ?',
      [nextStatus, roll]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error toggling student verification status' });
  }
});

// ==========================================
// 11. Consolidated Dashboard Metrics / Stats
// ==========================================
router.get('/stats/:roll', async (req, res) => {
  try {
    const { roll } = req.params;
    
    const [studentRows] = await pool.query('SELECT * FROM students WHERE roll_number = ?', [roll]);
    const student = studentRows[0] || {};

    const [jobRows] = await pool.query('SELECT COUNT(*) as count FROM jobs');
    const [appRows] = await pool.query('SELECT COUNT(*) as count FROM applications');
    const [myAppRows] = await pool.query('SELECT COUNT(*) as count FROM applications WHERE student_roll = ?', [roll]);
    const [placedRows] = await pool.query("SELECT COUNT(*) as count FROM applications WHERE status = 'Offer Extended'");
    const [screeningRows] = await pool.query("SELECT COUNT(*) as count FROM applications WHERE status IN ('Applied', 'Screening')");

    res.json({
      totalJobs: jobRows[0].count,
      totalApplications: myAppRows[0].count,
      placedCount: 420 + placedRows[0].count, // Simulated offset + database count
      pendingReviewCount: screeningRows[0].count,
      companiesVisited: 85,
      highestPackage: "₹36.0 LPA",
      averagePackage: "₹8.85 LPA",
      profileComplete: student.resume_uploaded ? 90 : 15
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error loading stats' });
  }
});

// ==========================================
// 12. Administrative Portal Auth & Data
// ==========================================
router.post('/admin/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE username = ? OR (email = ? AND email != "admin123@gmail.com")', 
      [username, email]
    );
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Username or Email already registered' });
    }

    const [roles] = await pool.query('SELECT id FROM roles WHERE name = ?', ['Admin']);
    if (roles.length === 0) {
      return res.status(500).json({ error: 'Admin role not found in system' });
    }
    const adminRoleId = roles[0].id;

    await pool.query(
      'INSERT INTO users (username, email, password, role_id, is_active) VALUES (?, ?, ?, ?, 1)',
      [username, email, password, adminRoleId]
    );

    res.json({ success: true, message: 'Administrator registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error registering administrator' });
  }
});

router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await pool.query(
      `SELECT u.*, r.name as roleName 
       FROM users u 
       JOIN roles r ON u.role_id = r.id 
       WHERE (u.email = ? OR u.username = ?) AND u.password = ? AND r.name = 'Admin'`,
      [email, email, password]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    res.json({ success: true, username: users[0].username, email: users[0].email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error during administrator login' });
  }
});

router.get('/admin/data', async (req, res) => {
  try {
    const { adminUser } = req.query;
    let studentsQuery = 'SELECT * FROM students ORDER BY id DESC';
    if (adminUser === 'admin123@gmail.com') {
      studentsQuery = 'SELECT * FROM students WHERE online_registered = 1 ORDER BY id DESC';
    }
    const [students] = await pool.query(studentsQuery);

    const [users] = await pool.query(
      `SELECT u.id, u.username, u.email, u.is_active, r.name as roleName 
       FROM users u 
       LEFT JOIN roles r ON u.role_id = r.id 
       ORDER BY u.id DESC`
    );

    res.json({
      students,
      users
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching administrator portal dashboard data' });
  }
});

export default router;
