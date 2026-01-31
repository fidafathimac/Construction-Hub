// import mongoose, { Schema } from "mongoose";

// const staffschema=new Schema({
//     firstname:{type:String,required:true},
//     lastname:{type:String,required:true},
//     email:{type:String,required:true,unique:true},
//     contact:{type:String,required:true,unique:true},
//     qualification:{type:String,required:true},
//     post:{type:String,required:true},
//     password:{type:String,required:true},
//     profilephoto:{type:String},
//     commonKey:{type:Schema.Types.ObjectId,
//         ref:"Login",required:true
//     }
// })
// const STAFF=mongoose.model("Staff",staffschema)
// export default STAFF
import mongoose from 'mongoose';

const staffSchema = new mongoose.Schema({
  firstName:     { type: String, required: true },
  lastName:      { type: String, required: true },
  email:         { type: String, required: true, unique: true },
  contact:       { type: String, required: true },
  qualification: { type: String, required: true },
  post:          { type: String, required: true },
  dp:            { type: String, required: true }, // profile picture filename
  password:      { type: String, required: true },
  status:        { type: String, enum: ['Working', 'Non Working'], default: 'Working' },
  commonKey:     { type: mongoose.Schema.Types.ObjectId, ref: 'Login', required: true },
});

const STAFF = mongoose.model('Staff', staffSchema);

export default STAFF;