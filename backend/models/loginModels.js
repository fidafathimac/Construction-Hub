import mongoose, { Schema } from "mongoose";

const loginschema=new Schema({
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    role:{type:String,required:true}
})
const LOGIN =mongoose.model("Login",loginschema);
export default LOGIN