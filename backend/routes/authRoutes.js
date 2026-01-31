import express from "express"
import { logincontroller } from "../controller/logincontroller.js"

const loginrouter=express.Router()

loginrouter.post("/",logincontroller)

export default loginrouter

