import fs from 'fs';
import path from 'path';
import { pool } from './db.js';
import { hash } from 'bcrypt'; // Changed from 'crypto'
import jwt from 'jsonwebtoken'; // Added
const { sign } = jwt; // Added

const __dirname = import.meta.dirname;

const initializeTestDb = async () => {
  const sql = fs.readFileSync(path.resolve(__dirname, "../todo.sql"), "utf8");
  await pool.query(sql);
};

const insertTestUser = async (email, password) => {
  const hashedPassword = await hash(password, 10);
  await pool.query(
    'INSERT INTO account (email, password) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING',
    [email, hashedPassword]
  );
};

const getToken = (email) => {
  return sign({ user: email }, process.env.JWT_SECRET_KEY || 'test-secret-key');
};

export { initializeTestDb, insertTestUser, getToken };