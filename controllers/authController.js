import { User } from '../models/userModel.js';
import bcrypt from 'bcrypt'


export const register = async(req, res)=>{
  const {name, email, password, age, address} =req.body;
  console.log(req.body);
  if(!name || !email || !password || !age){
    res.status(400).json({
      success: false,
      message:"Enter all required fields"

    })
  }

  const existingUser = await User.findOne({email});
  if(existingUser){
    return res.status(400).json({
      success: false,
      message:`User with this email ${email} already exists`,
    })
  }

  try{

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      age,
      address
    });

    await newUser.save();
    return res.status(201).json({
      success: true,
      message: "user registered successfully",
      user:{
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        age: newUser.age,
        address: newUser.address
      }
    });
  } catch (error){
    return res.status(500).json({
      success: false,
      message:"Error occured while registering user"
    })
  }
}

//Login user

export const login = async(req, res)=>{
  const {name, email, password}=req.body
  console.log(req.body)

  if(!name || !email || !password){
    res.status(400).json({
      succcess:false,
      message:"All fields required"
    })
  }

  const userExists = await User.findOne({email})
  if(!userExists){
    res.status(404).json({
      success:false,
      message:"User does not exist"
    })
  }

  try{
    const isMatch = await bcrypt.compare(password, userExists.password);
    if(!isMatch){
      res.status(401).json({
        success:false,
        message:"Invalid password"
      })
    }

    res.status(200).json({
      success:true,
      message:"Login successful",
      user:{
        id:userExists._id,
        name:userExists.name,
        email:userExists.email
      }
    })

  }catch(error){
      res.status(500).json({
        success:false,
        message:"Error occured during login"
      })
  }
}