import express from "express"
import { upload } from "../multer.js"
import { addproject, allproject, allstaffs, editclient, editstaff, getallclients, getCounts, registerClient, updateclient, updateStaff } from "../controller/admincontroller.js"


const adminroutes=express.Router()
adminroutes.post('/register',upload.single('profilephoto'),registerClient)
adminroutes.get('/allclients',getallclients)
adminroutes.post('/addproject',upload.single('projectImage'),addproject)
adminroutes.get('/allstaffs',allstaffs)
adminroutes.get('/allproject',allproject)
adminroutes.get('/editstaff/:id',editstaff)
adminroutes.put('/edit/:id',upload.single('staffImage'),updateStaff)
adminroutes.get('/editclient/:id',editclient)
adminroutes.put('/editselectedclient/:id',upload.single('clientImage'),updateclient)
adminroutes.get("/allstats",getCounts)
export default adminroutes
