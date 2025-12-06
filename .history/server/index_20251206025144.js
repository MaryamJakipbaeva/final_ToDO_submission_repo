import express from 'express'
import cors from 'cors'
import {pool} from './helper/db.js'

const port = process.env.Port


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))





