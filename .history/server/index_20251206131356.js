const express = require('express');
const cors = require('cors');
const todoRouter = require('./routers/todoRouter.js');

const port = process.env.PORT


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/',todoRouter)
app.use((err,req,res,next)=>{
  const statusCode = err.statusCode || 500
  res.status(statusCode).json({ error: err.message })
})

app.listen(port)




