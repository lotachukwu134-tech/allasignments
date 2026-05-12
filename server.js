import express from 'express'
import dotenv from 'dotenv'
import userRoutes from './routes/userRoute.js';
import authRoutes  from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT ||  4000;

//Midlleware
app.use(express.json());


//Routes
app.use(`/users`, userRoutes)
app.use(`/auth`, authRoutes)
app.use(`/posts`, postRoutes)



app.get(`/`,(req,res)=>{
    res.json({message: 'hello world!'});
})


app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`);
})