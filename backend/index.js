import express from 'express'
import cors from 'cors'
import { configDotenv } from 'dotenv';
import mongoose from 'mongoose';
import route from './routes/Routes.js';
import loginrouter from './routes/authRoutes.js';
import adminroutes from './routes/adminroutes.js';
import Staffrouter from './routes/Staffroutes.js';
import Taskrouter from './routes/taskRouter.js';
import scheduleRouter from './routes/scheduleRoutes.js';
import projectRouter from './routes/projectRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';

configDotenv();
const app=express()
app.use(cors())
app.use(express.json())

const URL=process.env.MONGO_URI
const PORT=process.env.PORT

mongoose.connect(URL)
.then(()=>{
    console.log("mongodb connected succesfully");

})
.catch(error =>{
    console.log('connection error', error.message);
})

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
    
})


app.use('/api', route)
app.use('/api/login', loginrouter )
app.use('/api/admin',adminroutes)
app.use("/uploads", express.static("uploads"));
app.use("/uploads/clients", express.static("uploads/clients"));
app.use("/api/staff",Staffrouter)
app.use("/api/task",Taskrouter)
app.use("/api/schedule",scheduleRouter)
app.use("/api/project",projectRouter)
app.use("/api/complaint",complaintRoutes

)


