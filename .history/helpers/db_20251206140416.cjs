// helpers/db.cjs — FINAL WORKING VERSION
require('dotenv').config();

const { Pool } = require('pg');

const openDb = () => {
  const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.NODE_ENV === 'development' ? process.env.DB_NAME : process.env.TEST_DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
  });
  return pool;
};

const pool = openDb();

module.exports = { pool };