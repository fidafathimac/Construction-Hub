import LOGIN from "../models/loginModels.js";
import bcrypt from "bcrypt"; // <-- ADD THIS


export const logincontroller=async(req,res)=>{
    const{username,password}=req.body
    console.log(username,password);
    try{
        const user=await LOGIN.findOne({username})

        if(!user){
            return res.status(400).json({message:'invalid username'})
        }
        const ismatch=await bcrypt.compare(password,user.password)
        if(!ismatch){
            return res.status(400).json({message:'invalid paassword'})
        }

        res.json({message:'login successful',user})
        

    
}
catch(e){
    console.log(e);
    res.status(500).json({message:'server error'})
    
}
}