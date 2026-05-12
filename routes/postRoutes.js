import express from 'express'
import { createPost, deletePost, editPost, getAllposts, getOnePost } from '../controllers/postController.js'

const postRoutes = express.Router()
postRoutes.get(`/allPosts`, getAllposts)
postRoutes.get(`/aPost/:id`, getOnePost)
postRoutes.post(`/newPost`, createPost)
postRoutes.post(`/edit/:id`, editPost)
postRoutes.delete(`/delete/:id`, deletePost)
export default postRoutes