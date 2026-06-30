import pool from './db.js';

const seed = async () => {
  try {
    console.log('Starting database seeding...');

    // Drop tables in correct order
    await pool.query('DROP TABLE IF EXISTS audit_logs');
    await pool.query('DROP TABLE IF EXISTS attendance');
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
        missing_sections VARCHAR(255) DEFAULT 'Projects'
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
    // In a real application, passwords would be hashed. For this dashboard/demo project, we'll store simple passwords
    await pool.query('INSERT INTO users (username, password, email, role_id) VALUES (?, ?, ?, ?)', 
      ['admin', 'admin123', 'admin@smartcampus.edu', adminRole.insertId]);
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
    const placementStatuses = ['Placed', 'Unplaced', 'In-Progress'];

    const studentIds = [];
    const academicYears = ['2022-2023', '2023-2024', '2024-2025', '2025-2026'];

    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const yearIdx = i % academicYears.length;
      const startYear = 2022 + yearIdx;
      const roll = `${startYear}CS${100 + i + 1}`;
      const department = depts[i % depts.length];
      const academic_year = academicYears[yearIdx];
      
      // GPA random distribution (6.5 to 9.8)
      const gpa = (Math.random() * (9.8 - 6.5) + 6.5).toFixed(2);
      
      // Seed placement info
      let status = 'Unplaced';
      let company = null;
      let salary = null;

      // Higher GPA students are more likely to be placed
      const rand = Math.random();
      if (department === 'CSE') {
        // CSE gets top placements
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
      } else if (department === 'ETC' || department === 'EE') {
        // ETC/EE gets mid placements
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
        // Other departments get core/IT services placements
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

      // Assign salary based on company tier to make statistics highly distinct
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

      // Seed skill metrics
      const programming_skill = Math.floor(Math.random() * (98 - 50) + 50);
      const communication_skill = Math.floor(Math.random() * (98 - 60) + 60);
      const aptitude_skill = Math.floor(Math.random() * (95 - 55) + 55);
      const certifications_completed = Math.floor(Math.random() * 4); // 0 to 3

      // Seed resume metrics
      const resume_uploaded = Math.random() < 0.85 ? 1 : 0;
      const resume_completion = resume_uploaded ? Math.floor(Math.random() * (100 - 60) + 60) : 0;
      const ats_score = resume_uploaded ? Math.floor(Math.random() * (95 - 45) + 45) : 0;
      
      const sections = ['Projects', 'Certifications', 'Summary', 'Experience', 'Skills'];
      const missing_count = Math.floor(Math.random() * 3); // 0 to 2 missing
      const shuffled = [...sections].sort(() => 0.5 - Math.random());
      const missing_sections = resume_uploaded && missing_count > 0 ? shuffled.slice(0, missing_count).join(', ') : 'None';

      const [res] = await pool.query(
        `INSERT INTO students (roll_number, name, department, gpa, placement_status, company_name, salary_package, academic_year,
                               programming_skill, communication_skill, aptitude_skill, certifications_completed,
                               resume_uploaded, resume_completion, ats_score, missing_sections) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          roll, name, department, gpa, status, company, salary, academic_year,
          programming_skill, communication_skill, aptitude_skill, certifications_completed,
          resume_uploaded, resume_completion, ats_score, missing_sections
        ]
      );
      studentIds.push({ id: res.insertId, gpa });
    }

    console.log(`${studentIds.length} Students seeded.`);

    // Seed Attendance
    // Generate dates for the past 30 days (excluding weekends)
    const dates = [];
    let current = new Date();
    current.setDate(current.getDate() - 40); // Start 40 days ago

    while (dates.length < 30) {
      const day = current.getDay();
      if (day !== 0 && day !== 6) { // Skip weekends (Sunday=0, Saturday=6)
        dates.push(new Date(current).toISOString().split('T')[0]);
      }
      current.setDate(current.getDate() + 1);
    }

    console.log(`Generating attendance records for 30 school days...`);

    const attendanceRecords = [];
    for (const student of studentIds) {
      // Students with higher GPA are generally more regular (e.g. 90% attendance)
      // Students with lower GPA might have lower attendance (e.g. 70% attendance)
      const basePresenceProb = student.gpa > 8.5 ? 0.92 : student.gpa > 7.5 ? 0.83 : 0.68;

      for (const date of dates) {
        const status = Math.random() < basePresenceProb ? 'Present' : 'Absent';
        attendanceRecords.push([student.id, date, status]);
      }
    }

    // Insert attendance in chunks to avoid query size limits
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

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seeding:', error);
    process.exit(1);
  }
};

seed();
