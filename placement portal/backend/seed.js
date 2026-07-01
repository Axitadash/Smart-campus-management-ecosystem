import pool from './db.js';

const seed = async () => {
  try {
    console.log('Starting database seeding...');

    // Drop tables in correct order to avoid foreign key errors
    await pool.query('DROP TABLE IF EXISTS audit_logs');
    await pool.query('DROP TABLE IF EXISTS attendance');
    await pool.query('DROP TABLE IF EXISTS forum_replies');
    await pool.query('DROP TABLE IF EXISTS forum_threads');
    await pool.query('DROP TABLE IF EXISTS application_timeline');
    await pool.query('DROP TABLE IF EXISTS applications');
    await pool.query('DROP TABLE IF EXISTS certificates');
    await pool.query('DROP TABLE IF EXISTS resumes');
    await pool.query('DROP TABLE IF EXISTS resume_data');
    await pool.query('DROP TABLE IF EXISTS company_reviews');
    await pool.query('DROP TABLE IF EXISTS events');
    await pool.query('DROP TABLE IF EXISTS notices');
    await pool.query('DROP TABLE IF EXISTS prep_mcqs');
    await pool.query('DROP TABLE IF EXISTS jobs');
    await pool.query('DROP TABLE IF EXISTS students');
    await pool.query('DROP TABLE IF EXISTS notifications');
    await pool.query('DROP TABLE IF EXISTS users');
    await pool.query('DROP TABLE IF EXISTS roles');
    console.log('Existing tables dropped.');

    // 1. Create Roles Table
    await pool.query(`
      CREATE TABLE roles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE,
        permissions JSON NOT NULL
      )
    `);

    // 2. Create Users Table
    await pool.query(`
      CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        role_id INT,
        is_active TINYINT DEFAULT 1,
        FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE SET NULL
      )
    `);

    // 2.5. Create Audit Logs Table
    await pool.query(`
      CREATE TABLE audit_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        username VARCHAR(100) NOT NULL,
        action VARCHAR(100) NOT NULL,
        details TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
      )
    `);

    // 3. Create Students Table
    await pool.query(`
      CREATE TABLE students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        roll_number VARCHAR(20) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        department VARCHAR(50) NOT NULL,
        gpa DECIMAL(3,2) NOT NULL,
        placement_status ENUM('Placed', 'Unplaced', 'In-Progress') DEFAULT 'Unplaced',
        company_name VARCHAR(100) DEFAULT NULL,
        salary_package DECIMAL(5,2) DEFAULT NULL,
        academic_year VARCHAR(9) NOT NULL,
        programming_skill INT DEFAULT 70,
        communication_skill INT DEFAULT 75,
        aptitude_skill INT DEFAULT 65,
        certifications_completed INT DEFAULT 1,
        resume_uploaded TINYINT DEFAULT 1,
        resume_completion INT DEFAULT 80,
        ats_score INT DEFAULT 75,
        missing_sections VARCHAR(255) DEFAULT 'Projects',
        semester VARCHAR(10) DEFAULT '6',
        classes_attended INT DEFAULT 85,
        classes_held INT DEFAULT 100,
        email VARCHAR(100) DEFAULT NULL,
        password VARCHAR(100) DEFAULT 'pmec123',
        grades JSON DEFAULT NULL,
        fee_details JSON DEFAULT NULL,
        uploaded_docs JSON DEFAULT NULL,
        online_registered TINYINT DEFAULT 0
      )
    `);

    // 4. Create Attendance Table
    await pool.query(`
      CREATE TABLE attendance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        student_id INT NOT NULL,
        date DATE NOT NULL,
        status ENUM('Present', 'Absent') NOT NULL,
        FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
        UNIQUE KEY unique_student_date (student_id, date)
      )
    `);

    // 5. Create Notifications Table
    await pool.query(`
      CREATE TABLE notifications (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        message TEXT NOT NULL,
        target_role VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 6. Create Jobs Table
    await pool.query(`
      CREATE TABLE jobs (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        company VARCHAR(100) NOT NULL,
        logo_color VARCHAR(100),
        logo_text VARCHAR(10),
        location VARCHAR(150),
        type VARCHAR(50),
        salary VARCHAR(100),
        department VARCHAR(100),
        eligibility VARCHAR(255),
        deadline DATE,
        description TEXT,
        requirements JSON
      )
    `);

    // 7. Create Resumes Table
    await pool.query(`
      CREATE TABLE resumes (
        id VARCHAR(50) PRIMARY KEY,
        student_roll VARCHAR(20) NOT NULL,
        name VARCHAR(150) NOT NULL,
        size VARCHAR(20),
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (student_roll) REFERENCES students(roll_number) ON DELETE CASCADE
      )
    `);

    // 8. Create Applications Table
    await pool.query(`
      CREATE TABLE applications (
        id VARCHAR(50) PRIMARY KEY,
        job_id VARCHAR(50) NOT NULL,
        student_roll VARCHAR(20) NOT NULL,
        resume_id VARCHAR(50),
        applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(50) DEFAULT 'Applied',
        FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
        FOREIGN KEY (student_roll) REFERENCES students(roll_number) ON DELETE CASCADE,
        FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE SET NULL
      )
    `);

    // 9. Create Application Timeline Table
    await pool.query(`
      CREATE TABLE application_timeline (
        id INT AUTO_INCREMENT PRIMARY KEY,
        application_id VARCHAR(50) NOT NULL,
        status VARCHAR(50) NOT NULL,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        comment TEXT,
        FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE
      )
    `);

    // 10. Create Notices Table
    await pool.query(`
      CREATE TABLE notices (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        text TEXT NOT NULL,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        type VARCHAR(50)
      )
    `);

    // 11. Create Events Table
    await pool.query(`
      CREATE TABLE events (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        date DATE NOT NULL,
        time VARCHAR(50),
        venue VARCHAR(150),
        eligibility VARCHAR(150),
        seats INT,
        deadline DATE
      )
    `);

    // 12. Create Certificates Table
    await pool.query(`
      CREATE TABLE certificates (
        id VARCHAR(50) PRIMARY KEY,
        student_roll VARCHAR(20) NOT NULL,
        name VARCHAR(150) NOT NULL,
        issuer VARCHAR(100),
        category VARCHAR(50),
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (student_roll) REFERENCES students(roll_number) ON DELETE CASCADE
      )
    `);

    // 13. Create Resume Data Table
    await pool.query(`
      CREATE TABLE resume_data (
        student_roll VARCHAR(20) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100),
        phone VARCHAR(20),
        address VARCHAR(255),
        linkedin VARCHAR(150),
        github VARCHAR(150),
        portfolio VARCHAR(150),
        degree VARCHAR(150),
        college VARCHAR(255),
        cgpa VARCHAR(20),
        skills TEXT,
        experience TEXT,
        projects TEXT,
        certifications TEXT,
        FOREIGN KEY (student_roll) REFERENCES students(roll_number) ON DELETE CASCADE
      )
    `);

    // 14. Create Company Reviews Table
    await pool.query(`
      CREATE TABLE company_reviews (
        id VARCHAR(50) PRIMARY KEY,
        company VARCHAR(100) NOT NULL,
        author VARCHAR(100),
        rating INT,
        text TEXT,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 15. Create Forum Threads Table
    await pool.query(`
      CREATE TABLE forum_threads (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(100),
        content TEXT,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        likes INT DEFAULT 0
      )
    `);

    // 16. Create Forum Replies Table
    await pool.query(`
      CREATE TABLE forum_replies (
        id INT AUTO_INCREMENT PRIMARY KEY,
        thread_id VARCHAR(50) NOT NULL,
        author VARCHAR(100),
        content TEXT,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (thread_id) REFERENCES forum_threads(id) ON DELETE CASCADE
      )
    `);

    // 17. Create Prep MCQs Table
    await pool.query(`
      CREATE TABLE prep_mcqs (
        id VARCHAR(50) PRIMARY KEY,
        question TEXT NOT NULL,
        options JSON,
        correct INT,
        explanation TEXT
      )
    `);

    console.log('Tables created successfully.');

    // Seed Roles
    const adminPermissions = JSON.stringify({
      dashboard: ['read'],
      users: ['read', 'write'],
      roles: ['read', 'write'],
      notifications: ['read', 'write'],
      reports: ['read', 'write']
    });
    
    const teacherPermissions = JSON.stringify({
      dashboard: ['read'],
      users: ['read'],
      roles: ['read'],
      notifications: ['read', 'write'],
      reports: ['read']
    });

    const recruiterPermissions = JSON.stringify({
      dashboard: ['read'],
      users: [],
      roles: [],
      notifications: ['read'],
      reports: ['read']
    });

    const studentPermissions = JSON.stringify({
      dashboard: ['read'],
      users: [],
      roles: [],
      notifications: ['read'],
      reports: []
    });

    const [adminRole] = await pool.query('INSERT INTO roles (name, permissions) VALUES (?, ?)', ['Admin', adminPermissions]);
    const [teacherRole] = await pool.query('INSERT INTO roles (name, permissions) VALUES (?, ?)', ['Teacher', teacherPermissions]);
    const [recruiterRole] = await pool.query('INSERT INTO roles (name, permissions) VALUES (?, ?)', ['Recruiter', recruiterPermissions]);
    const [studentRole] = await pool.query('INSERT INTO roles (name, permissions) VALUES (?, ?)', ['Student', studentPermissions]);

    console.log('Roles seeded.');

    // Seed Users
    await pool.query('INSERT INTO users (username, password, email, role_id) VALUES (?, ?, ?, ?)', 
      ['admin', 'admin123', 'admin@smartcampus.edu', adminRole.insertId]);
    await pool.query('INSERT INTO users (username, password, email, role_id) VALUES (?, ?, ?, ?)', 
      ['admin123@gmail.com', 'SCME@123', 'admin123@gmail.com', adminRole.insertId]);
    await pool.query('INSERT INTO users (username, password, email, role_id) VALUES (?, ?, ?, ?)', 
      ['teacher', 'teacher123', 'teacher@smartcampus.edu', teacherRole.insertId]);
    await pool.query('INSERT INTO users (username, password, email, role_id) VALUES (?, ?, ?, ?)', 
      ['recruiter', 'recruiter123', 'recruiter@techcorp.com', recruiterRole.insertId]);
    await pool.query('INSERT INTO users (username, password, email, role_id) VALUES (?, ?, ?, ?)', 
      ['student', 'student123', 'student@smartcampus.edu', studentRole.insertId]);

    console.log('Default admin/staff users seeded.');

    // Seed Students
    const depts = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil'];
    const names = [
      'Aarav Sharma', 'Aditya Verma', 'Amit Patel', 'Ananya Iyer', 'Arjun Rao',
      'Devendra Singh', 'Diya Sen', 'Gaurav Joshi', 'Ishaan Nair', 'Kavya Reddy',
      'Krishna Kumar', 'Manish Gupta', 'Meera Nair', 'Neha Sharma', 'Nikhil Saxena',
      'Pooja Hegde', 'Pranav Shah', 'Rahul Bose', 'Riya Sen', 'Rohan Das',
      'Siddharth Roy', 'Sneha Paul', 'Tanvi Rao', 'Varun Mehta', 'Vikram Gill',
      'Yash Singhal', 'Alok Mishra', 'Deepa Nair', 'Harish Kalyan', 'Kriti Sanon',
      'Madhur Bhandarkar', 'Nisha Aggarwal', 'Omkar Patil', 'Preeti Desai', 'Rajesh Kanna',
      'Sandhya Rani', 'Tarun Teja', 'Uday Kiran', 'Vijay Devarakonda', 'Zoya Akhtar'
    ];

    const companies = ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Cognizant', 'Accenture', 'Wipro'];
    const academicYears = ['2022-2023', '2023-2024', '2024-2025', '2025-2026'];
    const studentIds = [];

    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const yearIdx = i % academicYears.length;
      const startYear = 2022 + yearIdx;
      const roll = `${startYear}CS${100 + i + 1}`;
      const department = depts[i % depts.length];
      const academic_year = academicYears[yearIdx];
      
      const gpa = (Math.random() * (9.8 - 6.5) + 6.5).toFixed(2);
      
      let status = 'Unplaced';
      let company = null;
      let salary = null;

      const rand = Math.random();
      if (department === 'CSE' || department === 'Computer Science') {
        if (gpa > 8.5) {
          status = 'Placed';
          company = rand < 0.4 ? 'Google' : (rand < 0.75 ? 'Microsoft' : 'Amazon');
        } else if (gpa > 7.5) {
          status = rand < 0.7 ? 'Placed' : 'In-Progress';
          company = rand < 0.3 ? 'Amazon' : (rand < 0.65 ? 'Accenture' : 'Cognizant');
        } else {
          status = rand < 0.4 ? 'Placed' : 'Unplaced';
          company = rand < 0.5 ? 'TCS' : 'Wipro';
        }
      } else if (department === 'ETC' || department === 'EE' || department === 'Electronics') {
        if (gpa > 8.5) {
          status = 'Placed';
          company = rand < 0.4 ? 'Microsoft' : (rand < 0.8 ? 'Amazon' : 'Accenture');
        } else if (gpa > 7.5) {
          status = rand < 0.6 ? 'Placed' : 'In-Progress';
          company = rand < 0.4 ? 'Accenture' : (rand < 0.75 ? 'Cognizant' : 'Infosys');
        } else {
          status = rand < 0.3 ? 'Placed' : 'Unplaced';
          company = rand < 0.5 ? 'TCS' : 'Wipro';
        }
      } else {
        if (gpa > 8.5) {
          status = 'Placed';
          company = rand < 0.5 ? 'Amazon' : 'Accenture';
        } else if (gpa > 7.5) {
          status = rand < 0.5 ? 'Placed' : 'In-Progress';
          company = rand < 0.5 ? 'Infosys' : 'TCS';
        } else {
          status = rand < 0.2 ? 'Placed' : 'Unplaced';
          company = 'Wipro';
        }
      }

      if (status === 'Placed' && company) {
        let minPkg = 3.2;
        let maxPkg = 5.0;
        if (company === 'Google') { minPkg = 28.0; maxPkg = 36.0; }
        else if (company === 'Microsoft') { minPkg = 22.0; maxPkg = 29.0; }
        else if (company === 'Amazon') { minPkg = 15.0; maxPkg = 21.0; }
        else if (company === 'Accenture') { minPkg = 6.5; maxPkg = 11.0; }
        else if (company === 'Cognizant') { minPkg = 5.5; maxPkg = 8.5; }
        else if (company === 'Infosys') { minPkg = 4.5; maxPkg = 7.0; }
        else if (company === 'TCS') { minPkg = 3.6; maxPkg = 5.5; }
        else if (company === 'Wipro') { minPkg = 3.2; maxPkg = 5.0; }
        
        salary = (Math.random() * (maxPkg - minPkg) + minPkg).toFixed(2);
      }

      const programming_skill = Math.floor(Math.random() * (98 - 50) + 50);
      const communication_skill = Math.floor(Math.random() * (98 - 60) + 60);
      const aptitude_skill = Math.floor(Math.random() * (95 - 55) + 55);
      const certifications_completed = Math.floor(Math.random() * 4);

      const resume_uploaded = Math.random() < 0.85 ? 1 : 0;
      const resume_completion = resume_uploaded ? Math.floor(Math.random() * (100 - 60) + 60) : 0;
      const ats_score = resume_uploaded ? Math.floor(Math.random() * (95 - 45) + 45) : 0;
      
      const sections = ['Projects', 'Certifications', 'Summary', 'Experience', 'Skills'];
      const missing_count = Math.floor(Math.random() * 3);
      const shuffled = [...sections].sort(() => 0.5 - Math.random());
      const missing_sections = resume_uploaded && missing_count > 0 ? shuffled.slice(0, missing_count).join(', ') : 'None';

      const email = `${name.toLowerCase().replace(/ /g, '.')}@pmec.ac.in`;
      const attendanceVal = Math.floor(Math.random() * (98 - 65) + 65);
      const grades = JSON.stringify({ DAA: 9, CD: 8, SE: 9, OT: 8 });
      const feeDetails = JSON.stringify({ total: 45000, paid: 45000, dues: 0, transactions: [{ date: "2026-01-10", amount: 45000, status: "Success", receiptId: "PMEC-REC-1092" }] });
      const uploadedDocs = JSON.stringify([{ name: "JEE_Rank_Card.pdf", date: "2026-06-15" }]);

      const [res] = await pool.query(
        `INSERT INTO students (roll_number, name, department, gpa, placement_status, company_name, salary_package, academic_year,
                               programming_skill, communication_skill, aptitude_skill, certifications_completed,
                               resume_uploaded, resume_completion, ats_score, missing_sections,
                               semester, classes_attended, classes_held, email, password, grades, fee_details, uploaded_docs) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          roll, name, department, gpa, status, company, salary, academic_year,
          programming_skill, communication_skill, aptitude_skill, certifications_completed,
          resume_uploaded, resume_completion, ats_score, missing_sections,
          "6", attendanceVal, 100, email, "pmec123", grades, feeDetails, uploadedDocs
        ]
      );
      studentIds.push({ id: res.insertId, gpa, roll });
    }

    console.log(`${studentIds.length} Students seeded.`);

    // Seed Attendance
    const dates = [];
    let current = new Date();
    current.setDate(current.getDate() - 40);

    while (dates.length < 30) {
      const day = current.getDay();
      if (day !== 0 && day !== 6) {
        dates.push(new Date(current).toISOString().split('T')[0]);
      }
      current.setDate(current.getDate() + 1);
    }

    console.log(`Generating attendance records for 30 school days...`);

    const attendanceRecords = [];
    for (const student of studentIds) {
      const basePresenceProb = student.gpa > 8.5 ? 0.92 : student.gpa > 7.5 ? 0.83 : 0.68;

      for (const date of dates) {
        const status = Math.random() < basePresenceProb ? 'Present' : 'Absent';
        attendanceRecords.push([student.id, date, status]);
      }
    }

    const chunkSize = 200;
    for (let i = 0; i < attendanceRecords.length; i += chunkSize) {
      const chunk = attendanceRecords.slice(i, i + chunkSize);
      const valuesPlaceholders = chunk.map(() => '(?, ?, ?)').join(', ');
      const flatValues = chunk.reduce((acc, val) => acc.concat(val), []);
      
      await pool.query(
        `INSERT INTO attendance (student_id, date, status) VALUES ${valuesPlaceholders}`,
        flatValues
      );
    }

    console.log(`${attendanceRecords.length} Attendance records seeded.`);

    // Seed Notifications
    await pool.query(`
      INSERT INTO notifications (title, message, target_role) VALUES 
      ('Welcome to the Campus Portal', 'The new admin dashboard and placement tracking portal are now online.', 'All'),
      ('Midterm Marks Submission Deadline', 'All faculty members are requested to submit the internal marks by next Friday.', 'Teacher'),
      ('TCS Campus Recruitment Drive', 'TCS is hosting a drive for 2026 graduates on July 10th. Register by July 5th.', 'Student'),
      ('Placement Analytics Released', 'The comprehensive placement report for Academic Year 2025-2026 is available for download.', 'Admin')
    `);

    console.log('Notifications seeded.');

    // Seed Audit Logs
    await pool.query(`
      INSERT INTO audit_logs (user_id, username, action, details) VALUES 
      (1, 'admin', 'User Login', 'Administrator authenticated successfully from IP 127.0.0.1'),
      (1, 'admin', 'Database Seed', 'System databases initialized and loaded with student rosters and attendance logs'),
      (1, 'admin', 'Role Configuration', 'Assigned security descriptors for Student, Teacher, and Recruiter user entities'),
      (2, 'teacher', 'User Login', 'Faculty member logged in to review class rosters')
    `);
    console.log('Audit logs seeded.');

    // Seed Jobs
    const SEED_TEMPLATES = [
      {
        dept: "Computer Science and Engineering",
        jobs: [
          { title: "Frontend Developer", company: "TCS", salary: "₹6,50,000 / Year", type: "Full-time", location: "Bhubaneswar, Odisha", desc: "Build responsive user interfaces for modern web applications.", reqs: ["Knowledge of HTML, CSS, JavaScript", "Familiarity with React or Angular", "Good communication skills"] },
          { title: "Systems Analyst", company: "Wipro", salary: "₹7,20,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Analyze and design information systems to solve business requirements.", reqs: ["Systems design knowledge", "SQL and Database concepts", "Analytical mindset"] },
          { title: "Backend Engineer Intern", company: "Stripe", salary: "₹30,000 / Month", type: "Internship", location: "Remote", desc: "Scale financial infrastructure and payment transaction APIs.", reqs: ["Algorithms & Data Structures", "Python/Go/Ruby knowledge", "Rest APIs"] },
          { title: "Cloud Support Associate", company: "AWS", salary: "₹12,0,000 / Year", type: "Full-time", location: "Hyderabad, India", desc: "Support cloud deployments and assist in infrastructure scaling.", reqs: ["AWS Certified Associate", "Linux Shell scripting", "Networking basics"] },
          { title: "Data Engineer", company: "Infosys", salary: "₹8,00,000 / Year", type: "Full-time", location: "Pune, India", desc: "Manage large-scale data warehouses, ELT pipelines, and database reports.", reqs: ["Hadoop & Spark", "SQL scripting", "Python ETL tooling"] }
        ]
      },
      {
        dept: "Electronics and Telecommunication Engineering",
        jobs: [
          { title: "Telecom Network Engineer", company: "Reliance Jio", salary: "₹8,50,000 / Year", type: "Full-time", location: "Mumbai, India", desc: "Scale cellular tower bandwidth, configure routers, and optimize fiber networks.", reqs: ["Networking protocols (TCP/IP)", "Fiber optics systems", "Routing & Switching cert"] },
          { title: "Embedded Systems Intern", company: "Bosch", salary: "₹22,000 / Month", type: "Internship", location: "Bengaluru, India", desc: "Develop firmware for automotive microcontrollers and sensors.", reqs: ["Embedded C programming", "Microcontroller architectures", "Debugging oscilloscopes"] },
          { title: "VLSI Design Engineer", company: "Intel", salary: "₹15,00,000 / Year", type: "Full-time", location: "Bengaluru, India", desc: "Design and verify chip layouts, standard cells, and logic gates.", reqs: ["Verilog/VHDL", "Digital Logic Design", "EDA tools (Cadence/Synopsys)"] }
        ]
      },
      {
        dept: "Electrical Engineering",
        jobs: [
          { title: "Power Grid Engineer", company: "PGCIL", salary: "₹10,50,000 / Year", type: "Full-time", location: "Bhubaneswar, Odisha", desc: "Monitor high-voltage transmission lines and distribution substations.", reqs: ["Power Systems analysis", "Switchgear & Protection", "Grid stability metrics"] },
          { title: "Electrical Design Intern", company: "General Electric", salary: "₹20,000 / Month", type: "Internship", location: "Chennai, India", desc: "Draft circuit layouts and component load charts for turbine designs.", reqs: ["AutoCAD Electrical", "Circuit simulation (PSpice)", "Power transformer basics"] }
        ]
      },
      {
        dept: "Mechanical Engineering",
        jobs: [
          { title: "GET (Graduate Engineer Trainee)", company: "Tata Motors", salary: "₹8,50,000 / Year", type: "Full-time", location: "Pune, India", desc: "Gain training across automotive production lines, quality, and tooling.", reqs: ["Manufacturing Technology", "Engineering Drawing", "Thermodynamics basics"] }
        ]
      },
      {
        dept: "Civil Engineering",
        jobs: [
          { title: "Site Engineer", company: "L&T Construction", salary: "₹7,20,000 / Year", type: "Full-time", location: "Bhubaneswar, Odisha", desc: "Supervise concrete pours, reinforcement spacing, and daily logs.", reqs: ["Reinforced Concrete (RCC)", "Surveying (Total Station)", "Site crew leadership"] }
        ]
      }
    ];

    let jobCounter = 1;
    for (const t of SEED_TEMPLATES) {
      for (const j of t.jobs) {
        const colors = [
          "linear-gradient(135deg, #1d4ed8 0%, #06b6d4 100%)",
          "linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)",
          "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
          "linear-gradient(135deg, #b91c1c 0%, #ef4444 100%)",
          "linear-gradient(135deg, #4d7c0f 0%, #84cc16 100%)",
          "linear-gradient(135deg, #6d28d9 0%, #a855f7 100%)"
        ];
        const hash = j.company.charCodeAt(0) % colors.length;
        const logoColor = colors[hash];
        const logoText = j.company.charAt(0).toUpperCase();
        const jobId = "job-" + jobCounter++;

        await pool.query(
          `INSERT INTO jobs (id, title, company, logo_color, logo_text, location, type, salary, department, eligibility, deadline, description, requirements) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            jobId, j.title, j.company, logoColor, logoText, j.location, j.type, j.salary, t.dept,
            "CGPA >= 7.0, No Active Backlogs", "2026-07-15", j.desc, JSON.stringify(j.reqs)
          ]
        );
      }
    }
    console.log('Jobs seeded.');

    // Seed notices
    const notices = [
      { id: "not-1", title: "Reliance Industries Recruitment Drive", text: "Reliance Jamnagar operations drive scheduled for Chemical, Mechanical and Automobile branches. Last date to register is 5th July.", type: "drive" },
      { id: "not-2", title: "Aptitude training on Sunday", text: "Mandatory aptitude prep sessions for 2027 batch will be held on Sunday 9:00 AM at main seminar hall.", type: "training" },
      { id: "not-3", title: "Tata Steel Shortlisted Candidates", text: "List of candidates shortlisted for interviews in MME has been published in TPO center.", type: "results" }
    ];

    for (const n of notices) {
      await pool.query(
        'INSERT INTO notices (id, title, text, type) VALUES (?, ?, ?, ?)',
        [n.id, n.title, n.text, n.type]
      );
    }
    console.log('Notices seeded.');

    // Seed Events
    const events = [
      { id: "ev-1", title: "L&T Construction Site Drive", date: "2026-07-04", time: "09:30 AM", venue: "Civil Block Seminar Hall", eligibility: "CE/EE/ME, CGPA >= 6.5", seats: 80, deadline: "2026-07-02" },
      { id: "ev-2", title: "Jio Network Operations Drive", date: "2026-07-10", time: "10:00 AM", venue: "ETC Computer Labs", eligibility: "ETC/CSE, CGPA >= 7.0", seats: 120, deadline: "2026-07-08" },
      { id: "ev-3", title: "Tata Steel Metallurgy Selection", date: "2026-07-18", time: "09:00 AM", venue: "TPO Core Cell", eligibility: "MME/ME, CGPA >= 7.5", seats: 45, deadline: "2026-07-12" }
    ];

    for (const e of events) {
      await pool.query(
        'INSERT INTO events (id, title, date, time, venue, eligibility, seats, deadline) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [e.id, e.title, e.date, e.time, e.venue, e.eligibility, e.seats, e.deadline]
      );
    }
    console.log('Events seeded.');

    // Seed Company Reviews
    const reviews = [
      { id: "rev-1", company: "Reliance Jio", author: "Prakash Mohanty (Alumni)", rating: 5, text: "Jio's recruitment for ETC was highly organized. The written test had standard networking and aptitude MCQs. The technical panel focused on 5G concepts, routing tables, and a short coding stub. HR is positive and checks attitude." },
      { id: "rev-2", company: "TCS", author: "Subhashree Jena (Alumni)", rating: 4, text: "For the TCS Digital role, the coding questions were of moderate difficulty, mainly on array manipulations and string parsing. Revise SQL joins and basic normalization." },
      { id: "rev-3", company: "Tata Steel", author: "Manas Ranjan (Alumni)", rating: 5, text: "A great core experience! Heavy focus on metallurgy questions - ironmaking process, phase diagrams (Iron-Carbon), and destructive testing. The TPO portal was very helpful." }
    ];

    for (const r of reviews) {
      await pool.query(
        'INSERT INTO company_reviews (id, company, author, rating, text) VALUES (?, ?, ?, ?, ?)',
        [r.id, r.company, r.author, r.rating, r.text]
      );
    }
    console.log('Company reviews seeded.');

    // Seed Prep MCQs
    const prep_mcqs = [
      { id: "q-1", question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?", options: ["120 metres", "180 metres", "150 metres", "160 metres"], correct: 2, explanation: "Speed = 60 * (5/18) m/sec = 50/3 m/sec. Length = Speed * Time = (50/3) * 9 = 150 metres." },
      { id: "q-2", question: "Which of the following data structures operates in Last-In-First-Out (LIFO) order?", options: ["Queue", "Stack", "Linked List", "Binary Tree"], correct: 1, explanation: "A Stack adds and removes items from the top (LIFO order)." },
      { id: "q-3", question: "What is the time complexity of searching in a balanced Binary Search Tree (BST)?", options: ["O(N)", "O(N log N)", "O(log N)", "O(1)"], correct: 2, explanation: "In a balanced BST, search space is halved at each step, yielding logarithmic time O(log N)." },
      { id: "q-4", question: "Which process state is active when a process is waiting to be assigned to a processor?", options: ["New", "Running", "Waiting", "Ready"], correct: 3, explanation: "Processes in the Ready state are loaded in main memory and waiting for CPU allocation." }
    ];

    for (const q of prep_mcqs) {
      await pool.query(
        'INSERT INTO prep_mcqs (id, question, options, correct, explanation) VALUES (?, ?, ?, ?, ?)',
        [q.id, q.question, JSON.stringify(q.options), q.correct, q.explanation]
      );
    }
    console.log('Prep MCQs seeded.');

    // Seed Forum Threads & Replies
    const threads = [
      {
        id: "th-1",
        title: "How to prepare for VLSI interviews at Intel?",
        author: "Rohan Das (ETC)",
        content: "Hi seniors, Intel is arriving next month for ETC candidates. What are the key topics under digital design and VLSI to focus on? Any advice helps!",
        likes: 12,
        replies: [
          { author: "Siddharth Dash (Alumni)", content: "Hey Rohan, focus heavily on static timing analysis (STA), setup/hold time violations, and basic CMOS layout. Verilog stubs are also asked." },
          { author: "Alex Mercer", content: "Also brush up on flip-flops, multiplexer gates logic, and state machine designs. Best of luck!" }
        ]
      },
      {
        id: "th-2",
        title: "Tata Motors GET Interview Experience",
        author: "Sumit Kumar (Mechanical)",
        content: "Shared my GET mechanical interview logs. There were 3 rounds: Written MCQ (Aptitude/Tech), Technical Panel (GD, SolidWorks design, Fluid mechanics Qs), and HR round.",
        likes: 24,
        replies: []
      }
    ];

    for (const t of threads) {
      await pool.query(
        'INSERT INTO forum_threads (id, title, author, content, likes) VALUES (?, ?, ?, ?, ?)',
        [t.id, t.title, t.author, t.content, t.likes]
      );
      for (const rep of t.replies) {
        await pool.query(
          'INSERT INTO forum_replies (thread_id, author, content) VALUES (?, ?, ?)',
          [t.id, rep.author, rep.content]
        );
      }
    }
    console.log('Forums seeded.');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seeding:', error);
    process.exit(1);
  }
};

seed();
