import pg from 'pg';
const { Pool } = pg;
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'todo', // Hardcoded
  password: 'Maryzor_2004',
  port: 5432,
});

export { pool };