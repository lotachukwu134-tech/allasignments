import mongoose  from "mongoose";

const postSchema = new mongoose.Schema({

    title:{
        type: String,
        required: true
    },
    body:{
        type: String,
        required: true
    },
    author:{
        type: String,
        required: true
    },
    imageUrl:{
        type: String,
        required: true
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
},{ timestamps: true
})
 export const Post = mongoose.model('post', postSchema)