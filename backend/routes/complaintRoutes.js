import express from "express"
import { upload } from "../multer.js"
import { createComplaint } from "../controller/Complaintcontroller.js"
const complaintRoutes=express.Router()
complaintRoutes.post("/",upload.single("image"),createComplaint)
export default complaintRoutes
