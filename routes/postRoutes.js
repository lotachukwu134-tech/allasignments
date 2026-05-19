import express from 'express';
import { createPost, deletePost, editPost, getAllPost, getPost } from '../controllers/postController.js';


const postRoutes = express.Router()

postRoutes.post(`/createPost`, createPost)
postRoutes.get(`/getAll`, getAllPost)
postRoutes.get(`/getOne/:id`, getPost)
postRoutes.patch(`/editPost/:id`, editPost)
postRoutes.delete(`/deletepost/:id`, deletePost)
export default postRoutes