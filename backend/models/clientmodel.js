import mongoose, { Schema } from "mongoose";

const clientschema=new Schema({
    firstname:{type:String,required:true},
    lastname:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    contactnumber:{type:String,required:true,unique:true},
    place:{type:String,required:true},
    profilephoto:{type:String},
    commonKey:{type:Schema.Types.ObjectId,
        ref:"Login",required:true
    }
})
const CLIENT= mongoose.model("Client",clientschema) 
export default CLIENT