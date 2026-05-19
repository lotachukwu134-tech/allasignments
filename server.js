import express from'express'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import postRoutes from './routes/postRoutes.js';

import  ConnectDb  from './config/db.js';
dotenv.config();
const app = express()
const PORT = process.env.PORT || 6000
ConnectDb();
//MiddleWare
app.use(express.json())

//Routes
app.use(`/users`, userRoutes)
app.use(`/auth`, authRoutes)
app.use(`/posts`, postRoutes)

app.get(`/`,(req,res)=>{
    res.json({message:"hello world"})
})

app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}` )
})