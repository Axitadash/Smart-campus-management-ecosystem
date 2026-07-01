import mysql from 'mysql2/promise';

const testPass = async (password) => {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: password
    });
    console.log(`Successfully connected using password: "${password}"`);
    await connection.end();
    return true;
  } catch (error) {
    console.log(`Failed to connect using password: "${password}":`, error.message);
    return false;
  }
};

const main = async () => {
  await testPass('Nirjara@123');
  await testPass('SCME@123');
};

main();
