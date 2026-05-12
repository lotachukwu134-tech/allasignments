import { posts } from "../data/postData.js";

//Get all posts
export const getAllposts=(req,res)=>{
    res.json({
        message:"All users retrieved successfully",
        success: true,
        data:posts
    })
}

//Get one post
 export const getOnePost=(req,res)=>{
    const {id} = req.params
    const post = posts.find((post) => post.id === parseInt(id));

    if(!post){
        return res.status(404).json({
            success:false,
            message:"post not found"
        })
    }
    return res.status(200).json({
        success:true,
        message:"okey dokey",
        data: post
    })
}

//Create post


export const createPost=(req,res)=>{
    const {title,imageurl}=req.body
    
    const getNextUserId =()=>{
        if(posts.length===0) return 2601;
        return posts[posts.length-1].id +1;
    };

    const newPost={
       id:posts.length +1,
       title,
       imageurl,
       userid: getNextUserId(),
       dateposted: new Date().toISOString()
    }
    posts.push(newPost)

    res.status(201).json({
        success:true,
        message:"Posted successfully",
        newPost
        
    })
}

// Edit post
 export const editPost=(req,res)=>{
    const {id}= req.params
    const {title, imageurl}=req.body

    const post = posts.find((post) => post.id === parseInt(id))
    if(!post){
        return res.status(404).json({
            success:false,
            message:"no dey find wetin you no post. i don tell you before"
        })
    }
    if(title) post.title = title;
    if(imageurl) post.imageurl = imageurl
    
    res.status(200).json({
        success:true,
        message:"post updated"
    })
}

//Delete post
 export const deletePost =(req,res)=>{
    const {id}=req.body

    const findPost = posts.findIndex(Post => post.id===parseInt(id))
    if(findPost=== -1){
        res.status(404).json({
            success:false,
            message:"post not found"
        })
    }

    const deletedPost = posts.splice(findIndex, 1);

res.status(200).json({
    success: true,
    message:"post deleted",
    posts: deletedPost[0]
})

}