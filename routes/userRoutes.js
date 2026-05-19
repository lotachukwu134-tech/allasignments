import express from 'express';
 import { deleteUser, getAllUsers, getUser, updateUser } from '../controllers/userController.js';
const userRoutes =express.Router()
 userRoutes.get('/allUsers',getAllUsers)
 userRoutes.get('/getUser/:id', getUser)
 userRoutes.patch(`/update/:id`, updateUser)
 userRoutes.delete(`/delete/:id`, deleteUser)
export default userRoutes;