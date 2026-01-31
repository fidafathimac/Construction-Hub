import CLIENT from "../models/clientmodel.js";
import LOGIN from "../models/loginModels.js";
import bcrypt from "bcrypt"; // <-- ADD THIS
import { Project } from "../models/projectmodel.js";
import STAFF from "../models/staffmodel.js";

export const registerClient = async (req, res) => {
    console.log(req.body);
    
  try {
    const { firstName, lastName, place, email, contactnumber, password } = req.body;

    const existingClient = await LOGIN.findOne({ userName: email });
    if (existingClient) {
      return res.status(400).json({ message: 'Client with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const loginRecord = new LOGIN({
      username: email,
      password: hashedPassword,
      role: 'client',
    });
    await loginRecord.save();

    const imagePath = req.file ? req.file.path : null;

    const client = new CLIENT({
      firstname : firstName,
      lastname : lastName,
      place,
      email,
      contactnumber : contactnumber ,
      profilephoto: imagePath, // ✅ Save image path
      commonKey: loginRecord._id,
    });

    await client.save();

    res.status(201).json({ message: 'Client registered successfully', client });
  } catch (error) {
    console.error('Client registration failed:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
};


export const getallclients=async(req,res)=>{
  try{

    const clients=await CLIENT.find()
      res.status(201).json({ message: 'All Client fetched successfully', clients });


  }
  catch(e){
    console.log(e)
        res.status(500).json({ message: 'Something went wrong' });

  }
}




export const addproject = async (req, res) => {
  try {
    console.log(req.body);
    
    const { projectName, clientId, projectType, location, year, area, budget } = req.body;
console.log(req.file);

    const imagePath = req.file ? req.file.path : null;

    const project = new Project({
       projectName,
      client: clientId,
      projectType,
      location,
      year,
      area,
      budget,
      image: imagePath,
    });

    const saved = await project.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
export const allstaffs=async(req,res)=>{
  try{

    const staffs=await STAFF.find()
      res.status(201).json({ message: 'All Client fetched successfully', staffs });


  }
  catch(e){
    console.log(e)
        res.status(500).json({ message: 'Something went wrong' });

  }

}
export const allproject=async(req,res)=>{
  try{

  const project=await Project.find().populate("client", "firstname contactnumber place")
        res.status(201).json({ message: 'project fetched successfully', project });


}
 catch(e){
    console.log(e)
        res.status(500).json({ message: 'Something went wrong' });
 }
}
export const editstaff=async(req,res)=>{
  const{id}=req.params
  console.log(id);
  
  try{
    const editstaff=await STAFF.findById(id)
    res.status(201).json({message: 'staff fetched successfully', editstaff});
  }
  catch(e){
    console.log(e)
        res.status(500).json({ message: 'Something went wrong' });
 }
}


export const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(req.body);
    

    const {
      firstName,
      lastName,
      email,
      contact,
      qualification,
      post,
      password, // optional
    } = req.body;

    const updatedFields = {
      firstName,
      lastName,
      email,
      contact,
      qualification,
      post,
    };

    // Handle password update if provided
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updatedFields.password = hashedPassword;

      // Update password in loginData too
      const staff = await STAFF.findById(id);
      if (staff && staff.commonKey) {
        await loginData.findByIdAndUpdate(staff.commonKey, {
          passWord: hashedPassword,
        });
      }
    }

    // Handle profile picture update if provided
    if (req.file && req.file.filename) {
      updatedFields.dp = req.file.filename;
    }

    const updatedStaff = await STAFF.findByIdAndUpdate(id, updatedFields, {
      new: true,
    });

    if (!updatedStaff) {
      return res.status(404).json({ message: 'Staff not found' });
    }

    res.status(200).json({ message: 'Staff updated successfully', staff: updatedStaff });
  } catch (error) {
    console.error('Error updating staff:', error);
    res.status(500).json({ message: 'Failed to update staff', error: error.message });
  }
};
export const editclient=async(req,res)=>{

  
  const{id}=req.params
  console.log(id);
  
  try{
    const editclient=await CLIENT.findById(id);
    console.log(editclient);
    
    res.status(201).json({message: 'client fetched successfully', editclient});
  }
  catch(e){
    console.log(e)
        res.status(500).json({ message: 'Something went wrong' });
 }
}
export const updateclient = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(req.body);
    

    const {
      firstname,
      lastname,
      place,
      // email,
      contact,
      // qualification,
      // post,
      // password, // optional
    } = req.body;

    const updatedFields = {
      firstname,
      lastname,
      place,
      // email,
     contactnumber: contact ,
      // qualification,
      // post,
    };
    if (req.file && req.file.filename) {
      updatedFields.profilephoto = req.file.filename;
    }

    const updatedclient = await CLIENT.findByIdAndUpdate(id, updatedFields, {
      new: true,
    });

    if (!updatedclient) {
      return res.status(404).json({ message: 'client not found' });
    }

    res.status(200).json({ message: 'client updated successfully', client: updatedclient });
  } catch (error) {
    console.error('Error updating client:', error);
    res.status(500).json({ message: 'Failed to update client', error: error.message });
  }
};


export const getCounts = async (req, res) => {
    try {
      const [clientCount, staffCount, projectCount] = await Promise.all([
        CLIENT.countDocuments(),
        STAFF.countDocuments(),
        Project.countDocuments()
      ]);
  
      // Count projects by status
      const [pendingProjects, inProgressProjects,completedProjects] = await Promise.all([
        Project.countDocuments({ status: 'pending'}),
        Project.countDocuments({ status: 'in-progress'}),
        Project.countDocuments({ status: 'Completed'})
      ]);
  
      res.status(200).json({
        clients: clientCount,
        staff: staffCount,
        projects: projectCount,
        pendingProjects,
        inProgressProjects,
        completedProjects
      });
    } catch (error) {
      console.error("Error fetching counts:", error);
      res.status(500).json({ message: "Failed to fetch counts" });
    }
  };