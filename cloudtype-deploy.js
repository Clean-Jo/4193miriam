// Cloudtype 배포용 데이터베이스 설정
const mysql = require('mysql2/promise');

// Cloudtype 환경변수 사용
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'students_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// 연결 풀 생성
const pool = mysql.createPool(dbConfig);

// 연결 테스트 함수
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Cloudtype MySQL 연결 성공!');
    console.log(`데이터베이스: ${process.env.DB_NAME || 'students_db'}`);
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Cloudtype MySQL 연결 실패:', error.message);
    console.log('Cloudtype 환경변수 확인:');
    console.log('- DB_HOST:', process.env.DB_HOST);
    console.log('- DB_USER:', process.env.DB_USER);
    console.log('- DB_NAME:', process.env.DB_NAME);
    console.log('- DB_PORT:', process.env.DB_PORT);
    return false;
  }
}

module.exports = {
  pool,
  testConnection,
  dbConfig
}; 