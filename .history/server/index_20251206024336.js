import express from 'express'
import cors from 'cors'
import {pool} from './helper/db.js'

const port = process.env.Port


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



