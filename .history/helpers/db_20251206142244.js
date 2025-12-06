require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.NODE_ENV === 'development' ? 'todo' : 'todo_test',
  password: process.env.DB_PASSWORD || '',
  port: process.env.DB_PORT || 5432
});

module.exports = { pool };