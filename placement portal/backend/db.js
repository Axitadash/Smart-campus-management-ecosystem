import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the database connection
const initDB = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Nirjara@123',
    });
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'smart_campus_db'}\``);
    await connection.end();
    console.log(`Database '${process.env.DB_NAME || 'smart_campus_db'}' verified/created successfully.`);
  } catch (error) {
    console.error('Error initializing MySQL database connection:', error.message);
  }
};

await initDB();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Nirjara@123',
  database: process.env.DB_NAME || 'smart_campus_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;
