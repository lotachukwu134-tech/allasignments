import mongoose from "mongoose";
import { Post } from "./postModel.js";
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    address:{
        type:String,
        required:false
    },
    age:{
        type: Number,
        required: false
    }
 }, {
       timestamps: true
    
});

userSchema.virtual("posts", {
  ref: "post",
  localField: "_id",
  foreignField: "userId"
});

userSchema.set("toJSON", { virtuals: true });
userSchema.set("toObject", { virtuals: true });

export const User = mongoose.model('user', userSchema);

