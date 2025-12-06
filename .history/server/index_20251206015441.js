import express from 'express'
import cors from 'cors'
import pkg from 'pg'
import dotenv from 'dotenv'

const environment = process.env.NODE_ENV 
dotenv.config()

const port = 3001
const { Pool } = pkg

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.post('/create',(req,res)=>{
  const pool = openDb()

  pool.query('insert into task (description) values ($1) returning *',
  [req.body.description],
  (error, result) => {
    if (error) {
      return res.status(500).json({ error: error.message })
    }
    return res.status(200).json(result.rows[0])
  }
  )
})

app.delete('/delete/:id',(req,res)=>{
  const pool = openDb()
  const id = parseInt(req.params.id)

  pool.query('delete from task where id = $1',
  [id],
  (error, result) => {
    if (error) {
      return res.status(500).json({ error: error.message })
    }
    return res.status(200).json({id: id})
   }
  )
  })


app.get('/', (req, res) => {
  const pool = openDb()

  pool.query('SELECT * from task', (error, result) => {
    if (error) {
      return res.status(500).json({ error: error.message })
    }
    return res.status(200).json(result.rows)
  })
})

const openDb = () => {
  const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'todo',
    password: 'Maryzor_2004',
    port: 5432
  })
  return pool
}
app.listen(port)

# .env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=todo
TEST_DB_NAME=todo_test
DB_PASSWORD=your_actual_password_here    # ← put your real password (or leave empty if none)
DB_PORT=5432                              # or 5434 if you use that one
NODE_ENV=development