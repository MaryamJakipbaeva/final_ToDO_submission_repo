import express from 'express'
import cors from 'cors'
import todoRouter from './routers/todoRouter.js'

const port = process.env.Port


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))





