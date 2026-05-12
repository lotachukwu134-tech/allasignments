import {users} from '../data/userData.js';

export const registerUser=(req,res)=>{
     const { name, email, password } = req.body;

  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  // Check if user exists
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return res.status(409).json({
      success: false,
      message: "User already exists"
    });
  }


    const newUser = {
      id: users.length+ 1,
      name,
      email,
      password
    }
    console.log(newUser)
    
    users.push(newUser)


  return res.status(200).json({
       success:true,
       message:"User Registered Successfully",
    
       newUser:{
        id: newUser.id,
        name:newUser.name,
        email:newUser.email
       }

       
  });
}

export const userLogin=(req,res) =>{
    const {email, password} =req.body

    //validation
    if(!email|| !password){
        res.status(400).json({
            success: false,
            message: "email and password required"
        })
    }

    //check if user exists
    const user =users.find(user => user.email===email)
    if(!user){
        res.status(404).json({
            success:false,
            message:"User Not Found"
        })
    }

    res.status(200).json({
       success:true,
       message:"Login Successful",
       user:{
         id: user.id,
         name: user.name,
         email:user.email
       }
    })
}