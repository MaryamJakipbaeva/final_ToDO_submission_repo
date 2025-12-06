// helpers/db.cjs — FINAL VERSION THAT WORKS
require('dotenv').config();
const { Pool } = require('pg');

const openDb = () => {
  return new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.NODE_ENV === 'development' ? 
      (process.env.DB_NAME || 'todo') : 
      (process.env.TEST_DB_NAME || 'todo_test'),
    password: process.env.DB_PASSWORD || '',
    port: process.env.DB_PORT || 5432
  });
};

const pool = openDb();
module.exports = { pool };