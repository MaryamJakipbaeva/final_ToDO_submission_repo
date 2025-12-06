import express from 'express'
import cors from 'cors'
import pkg from 'pg'

const port = 3001
const { Pool } = pkg

const app = express()
app.use(cors())

app.get('/api/tasks', (req, res) => {
  res.status(200).json({result: "Success"})
})

app.listen(port)