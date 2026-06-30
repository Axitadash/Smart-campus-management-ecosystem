import pool from './db.js';

const check = async () => {
  try {
    console.log('=== Database Diagnostic Check ===');
    const [tables] = await pool.query('SHOW TABLES');
    console.log('\n1. Found Tables:');
    tables.forEach(t => console.log(`   - ${Object.values(t)[0]}`));

    const [[{ count: userCount }]] = await pool.query('SELECT COUNT(*) as count FROM users');
    const [[{ count: roleCount }]] = await pool.query('SELECT COUNT(*) as count FROM roles');
    const [[{ count: studentCount }]] = await pool.query('SELECT COUNT(*) as count FROM students');
    const [[{ count: attendanceCount }]] = await pool.query('SELECT COUNT(*) as count FROM attendance');
    const [[{ count: notificationCount }]] = await pool.query('SELECT COUNT(*) as count FROM notifications');

    console.log('\n2. Table Counts:');
    console.log(`   - roles:         ${roleCount} records`);
    console.log(`   - users:         ${userCount} records`);
    console.log(`   - students:      ${studentCount} records`);
    console.log(`   - attendance:    ${attendanceCount} records`);
    console.log(`   - notifications: ${notificationCount} records`);

    console.log('\n3. Student Sample (Top 5 Placed Candidates):');
    const [students] = await pool.query(`
      SELECT name, department, gpa, placement_status, company_name, salary_package 
      FROM students 
      WHERE placement_status = 'Placed' 
      ORDER BY salary_package DESC 
      LIMIT 5
    `);
    console.table(students);

    process.exit(0);
  } catch (error) {
    console.error('Error querying MySQL database:', error.message);
    process.exit(1);
  }
};

check();
