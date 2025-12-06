import {pool} from '../helpers/db.js'

const selectAllTasks = async () => {
  return await pool.query('SELECT * FROM task');
}

const insertTask = async (description) => {