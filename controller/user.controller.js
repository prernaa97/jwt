import bcrypt from "bcryptjs"
import { User } from "../model/user.model.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { request, response } from "express";
dotenv.config();
export const signIn = async(request,response,next)=>{
    try{
       let {email,password} = request.body;
       let user = await User.findOne({email});
       if(!user)
         return response.status(401).json({error: "Unauthorized user | Invalid email"});
         
      let status = await bcrypt.compare(password,user.password);
      return status ? response.status(200).json({message: "Sign in success", token: generateToken({id: user._id,email: user.email})}) : response.status(401).json({error:"Unauthorized user | Invalid password"});
    }
    catch(err){
        return response.status(500).json({error: "Internal Server Error"});
    }
}
export const signUp = async (request, response, next) => {
  try {
    let { username, email, password } = request.body;

    const saltKey = await bcrypt.genSalt(12);
    password = await bcrypt.hash(password, saltKey);

    await User.create({ username, email, password });

    return response.status(201).json({ message: "Sign up success" });
  } catch (err) {
    return response.status(500).json({ error: "Internal Server Error.." });
  }
};


export const getAll=async(request,response,next)=>{
  try{
       const users=await User.find();
       response.json(users);
  }catch(err){
        return response.status(500).json({error:"Internal Server Error.."});

  }
}

export const generateToken = (payload)=>{
    return jwt.sign(payload,process.env.TOKEN_SECRET,{
      expiresIn:"1h",
    });
}

export const fetch = async(request,response,next)=>{
    return response.status(200).json({fruitList:["Banana","Apple","Mango","Grapes"]});
}

export const gyaan = async(request,response,next)=>{
  return response.status(200).json("gyaan lelo thoda mujhse");
}

export const updation= async(request,response,next)=>{
  try{
    const user= await User.findByIdAndUpdate(request.params.id,request.body,{new:true});
    response.json(user);
  }catch(err){
    response.status(500).json({error:"some error is there in updation"})
  }
};