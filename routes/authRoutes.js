import express from 'express';
import { registerUser, userLogin } from '../controllers/authController.js';
const authRoutes = express.Router()
authRoutes.post('/register', registerUser)
authRoutes.post('/login', userLogin)
export default authRoutes;