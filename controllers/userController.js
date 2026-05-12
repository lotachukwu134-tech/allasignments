import {users} from '../data/userData.js';

export const getAllUsers=(req,res)=>{
    res.json({
        message:"All users retrieved successfully",
        success: true,
        data:users
    })
}

export const getUser=(req,res)=>{
    const {id} = req.params
     const user = users.find(user => user.id === parseInt(id));
  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }
   return res.json({
    message: "User retrieved successfully",
    success: true,
    data: user
  });
}

//update user
export const updateUser=(req,res)=>{
   const {id}=req.params
   const {name, email, password} = req.body

    const user = users.find(user => user.id === parseInt(id));
    if(!id){
       res.status(404).json({
        success:false,
        message:"user not found"
       })
    }
    // if(!name|| !email||!password){
    //   res.status(400).json({
    //     success:false,
    //     message:"all fields required"
    //   })
    // }

   
   if(name) user.name=name;
    if(email)user.email=email;
    if(password)user.password= password;

    return res.status(200).json({
      success:true,
      message:"user updated successfully",
      user:{
        id: user.id,
        name:user.name,
        email: user.email
      }
    })

}

//delete user
export const deleteUser=(req,res)=>{
const {id}=req.params;

const findUser=users.findIndex(user=>user.id===parseInt(id))

if(findUser=== -1){
  res.status(404).json({
    success:false,
    message:"user not found"
  })
}

const deleteUseer=users.splice(findUser, 1)

res.status(200).json({
  success:true,
  message:"Delete successful"
  //user: deleteUseer[0]
})

}