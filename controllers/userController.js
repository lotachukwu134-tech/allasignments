import mongoose from 'mongoose';
import { User } from '../models/userModel.js';

//GET ALL USERS
export const getAllUsers=async(req,res)=>{
  const users = await User.find();
   console.log("users", users)
    res.status(200).json({
        message:"All users retrieved successfully",
        success: true,
        data:users || null
      })
}
//GET ONE USER
 export const getUser = async(req,res)=>{
  try{
  const {id}=req.params
  const user = await User.findOne({_id: id})
  if(!user){
    res.status(404).json({
      success:false,
      message:"user not found"
    })
  }
  return res.status(200).json({
    success:true,
    message:"user identified",
    data: user 
  })
}catch(error){
  res.status(500).json({
    success:false,
    message:"Error retrieving user"
  })
}
}

//UPDATED USER
 export const updateUser = async(req, res)=>{
  try{
  const{id}=req.params;
  const{name,email,age}=req.body

  const user = await User.findOne({_id: id})
  if(!user){
    res.status(404).json({
      success:false,
      message:"User not found"
    })
  }
 
      if(name) user.name =name;
      if(email) user.email =email;
      if(age) user.age=age;

      await user.save()

      return res.status(200).json({
        success:true,
        message:"User updated successfully",
        data: user
      })
  }catch(error){
      return res.status(500).json({
        success:false,
        message:"error updating user"
      })
  }
}

//DELETE USER
 export const deleteUser = async(req,res)=>{
  try{
    const {id}=req.params;

    const findUser = await User.findOne({_id: id})
    if(!findUser){
      res.status(404).json({
        success:false,
        message:"User not found"
      })
    }

    const deletedUser = await User.findByIdAndDelete(id)

   return res.status(200).json({
  success:true,
  message:"Deleted successfully"
   })
  }catch(error){
    res.status(500).json({
      success:false,
      message:"error deleting user"
    })
  }
}