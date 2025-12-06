import { pool } from '../helpers/db.js';
import { Router } from 'express';
import { emptyOrRows } from '../helper/utils.js';


const router = Router();

router.get('/', (req, res,next) => {
  pool.query('select * from task', (error, result) => {
    if (error) {
      return next(error)
    }
    return res.status(200).json(emptyOrRows(result))
  })
})

router.post('/create', (req, res, next) => {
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

router.delete('/delete/:id',(req,res,next)=>{
  
  const id = parseInt(req.params.id)

  pool.query('delete from task where id = $1',
  [id],
  (error, result) => {
    if (error) {
      return next(error)
    }
    return res.status(200).json(emptyOrRows(result))
   }
  )
  })
export default router;
