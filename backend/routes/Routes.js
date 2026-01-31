import express from 'express'
import { registerStaff } from '../controller/staffController.js';
import { upload } from '../multer.js';


const route=express.Router();

route.post('/staff/register',upload.single('staffImage'), registerStaff)


export default route;