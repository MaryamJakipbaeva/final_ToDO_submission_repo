import { pool } from '../helpers/db.js';
import { Router } from 'express';
//import { emptyOrRows } from '../helper/utils.js';
import {auth} from '../helper/auth.js'
import { emptyOrRows } from '../helper/utils.js'
import {getTasks, postTask} from '../controllers/TaskController.js'
// todoRouter.js
import { selectAllTasks } from '../models/Task.js' // or wherever it is

const router = Router();

router.get('/', getTasks);

router.get('/', (req, res,next) => {
  pool.query('select * from task', (error, result) => {
    if (error) {
      return next(error)
    }
    return res.status(200).json(emptyOrRows(result))
  })
})

router.post('/create', auth,(req, res, next) => {
  const { description } = req.body;
  
  // Add validation
  if (!description || description.trim() === '') {
    return res.status(400).json({ error: 'Description is required' });
  }
  
  pool.query(
    'INSERT INTO task (description) VALUES ($1) RETURNING *',
    [description],
    (error, result) => {
      if (error) {
        return next(error);
      }
      return res.status(201).json(emptyOrRows(result)[0]); // Return the created task
    }
  );
});

router.delete('/delete/:id', auth,(req, res, next) => {
  const id = parseInt(req.params.id);
  pool.query(
    'DELETE FROM task WHERE id = $1 RETURNING *', // Add RETURNING *
    [id],
    (error, result) => {
      if (error) {
        return next(error);
      }
      // Check if anything was deleted
      if (result.rowCount === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }
      return res.status(200).json(emptyOrRows(result));
    }
  );
});
export default router;
