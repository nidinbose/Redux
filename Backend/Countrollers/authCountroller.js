import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../Modeles/auth.model.js'


const sign=jwt

export async function userRegister(req,res){
    try {
       const {email,password,conformPassword,name,role}=req.body
       if(!email||!password ||!conformPassword||!name || !role)
        return res.status(400).json({message:"Fields are empty"})
    if(password!==conformPassword)
        return res.status(400).json({message:"passwords dont match"})
    const existingUser=await User.findOne({email})
    if(existingUser)
        return res.status(400).json({message:"Alredy a user"})
    const hashedPassword=await bcrypt.hash(password,10)
    const newUser=await User.create({email,password:hashedPassword,name,role}) 
    if(!newUser)
        return res.status(400).json({message:"user creation failed"})

    return res.status(200).json({message:"User created successfully"})
    } catch (error) {
         return res.status(500).json({message:" Internal error in user creation"})
    }
}


export async function userLogin(req,res){
    try {
        const {email,password}=req.body
        if(!email||!password)
            return res.status(400).json({message:"fields are empty"})
        const checkUser=await User.findOne({email})
        if(!checkUser)
            return res.status(404).json({message:"User not found"})

        const isMatch=await bcrypt.compare(password,checkUser.password)
      if(!isMatch)
        return res.status(400).json({message:"Passwords dont match"})
           
      const token=jwt.sign({
        email:checkUser.email,
        name:checkUser.name,
        role:checkUser.role
      },process.env.JWT_KEY,{
        expiresIn:"2hr"
      })

      return  res.status(200).json({message:"authentication success",token})
    } catch (error) {
         return res.status(500).json({message:"Internal error in user login"})
    }
}