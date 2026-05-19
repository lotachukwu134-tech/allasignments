import mongoose from "mongoose";
import { Post } from "../models/postModel.js";
import { postValidationSchema } from "../validators/postValidator.js";

//Create Post
export const createPost = async(req,res)=>{
    try{
        // Validate request body
        const { error, value } = postValidationSchema.validate(req.body);
        if(error){
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }

        const{title, body, author, imageUrl, userId}=req.body

        const post = new Post({
            title,
            body,
            author,
            imageUrl,
            userId
        })
        await post.save();

        return res.status(201).json({
            success: true,
            message:"post created successfully",
            data: post
        })

    }catch(error){
       res.status(500).json({
        success: false,
        message:"Error occured while creating post"
       })
    }
}

//GET ALL POSTS
export const getAllPost = async(req,res)=>{
    const posts = await Post.find().populate("userId", "name email");
    console.log("posts", posts)

    res.status(200).json({
        success:true,
        message:"all posts",
        data: posts || null
    })
}

//GET ONE POST BY ID
export const getPost = async(req,res)=>{
    try{
        const {id}=req.params
        const post = await Post.findOne({_id: id}).populate("userId", "name email")
        if(!post){
            return res.status(404).json({
                success:false,
                message:"post not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Post",
            data: post
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Error retrieving post"
        })
    }
}

//EDIT A POST
export const editPost = async(req, res)=>{
    try{
        // Validate request body
        const { error } = postValidationSchema.validate(req.body);
        if(error){
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }

        const {id}=req.params;
        const {title,body,imageUrl,author, userId}=req.body

        const post = await Post.findOne({_id: id})
        if(!post){
            return res.status(404).json({
                success: false,
                message:"Post Not Found"
            })
        }

        if(title) post.title = title;
        if(body) post.body = body;
        if(author) post.author = author;
        if(imageUrl) post.imageUrl = imageUrl;
        if(userId) post.userId = userId

        await post.save()

        return res.status(200).json({
            success:true,
            message:"Post edited successfully",
            data: post
        })
        
    }catch(error){
        res.status(500).json({
            success: false,
            message:"Error editing post"
        })
    }
}

//DELETE POST
export const deletePost = async(req,res)=>{
    try{
        const {id}=req.params;
        const post = await Post.findOne({_id: id})
        if(!post){
            return res.status(404).json({
                success: false,
                message:"Post Not Found" 
            })
        }

        const deletedPost = await Post.findByIdAndDelete(id)
        
        return res.status(200).json({
            success:true,
            message:"Deleted successfully"
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message:"Error deleting post"
        }) 
    }
}