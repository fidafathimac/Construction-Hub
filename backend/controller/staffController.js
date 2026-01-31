import LOGIN from "../models/loginModels.js";
import { Project } from "../models/projectmodel.js";
import STAFF from "../models/staffmodel.js";
import bcrypt from "bcrypt"; // <-- ADD THIS
import { Task } from "../models/Task.js";

export const registerStaff = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      contact,
      qualification,
      post,
      password,
    } = req.body;

    console.log(req.body);

    const dp = req.file?.filename;

    if (!dp) {
      return res.status(400).json({ message: 'Profile picture is required' });
    }

    const existingStaff = await LOGIN.findOne({ username: email });
    if (existingStaff) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const loginRecord = new LOGIN({
      username: email,
      password: hashedPassword,
      role: "staff",
    });

    await loginRecord.save();

    const newStaff = new STAFF({
      firstName,
      lastName,
      email,
      contact,
      qualification,
      post,
      dp,
      password: hashedPassword,
      commonKey: loginRecord._id,
    });

    await newStaff.save();

    res
      .status(201)
      .json({ message: "Staff registered successfully", staff: newStaff });
  } catch (error) {
    console.error("Staff Registration Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};










// Optional: Get all staff
export const getAllStaff = async (req, res) => {
  try {
    const staffList = await STAFF.find();
    res.status(200).json(staffList);
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ message: 'Failed to fetch staff' });
  }
};
// GET: Get staff by login ID (commonKey)
export const getStaffByLoginId = async (req, res) => {
  try {
    const { loginId } = req.params;
console.log('stffid in home',loginId);

    const staff = await STAFF.findOne({ commonKey: loginId });

    if (!staff) {
      return res.status(404).json({ message: 'Staff not found' });
    }

    res.status(200).json(staff);
  } catch (error) {
    console.error('Error fetching staff by login ID:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


export const getstaffDashboardCounts = async (req, res) => {
  try {
    const { staffId } = req.params; // or req.query.staffId, depending on how you're passing it

    if (!staffId) {
      return res.status(400).json({ message: 'Staff ID is required' });
    }

    // Count all projects (optional: filter based on staff participation if needed)
    const totalProjects = await Project.countDocuments();

    // Count tasks assigned to this staff
    const totalTasks = await Task.countDocuments({ assignedTo: staffId });

    // Count only pending tasks for this staff
   const pendingTasks = await Task.countDocuments({ assignedTo: staffId, status: 'pending' });
    const inProgressTasks = await Task.countDocuments({ assignedTo: staffId, status: 'in-progress' });
    const completedTasks = await Task.countDocuments({ assignedTo: staffId, status: 'completed' });


    res.status(200).json({
      totalProjects,
      totalTasks,
      pendingTasks,
      inProgressTasks,
      completedTasks
    });
  } catch (error) {
    console.error('Error getting dashboard counts for staff:', error);
    res.status(500).json({ message: 'Failed to get counts', error: error.message });
  }
};

// // DELETE: Delete a staff member and associated login data
// export const deleteStaff = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Find the staff member by ID
//     const staff = await Staff.findById(id);
//     if (!staff) {
//       return res.status(404).json({ message: 'Staff not found' });
//     }

//     // Remove associated login data using commonKey
//     await loginData.findByIdAndDelete(staff.commonKey);

//     // Delete the staff document
//     await Staff.findByIdAndDelete(id);

//     res.status(200).json({ message: 'Staff deleted successfully' });
//   } catch (error) {
//     console.error('Error deleting staff:', error);
//     res.status(500).json({ message: 'Failed to delete staff', error: error.message });
//   }
// };

// //function to update the status of staff currently working or not working

// export const updateStaffStatus = async (req, res) => {
//   try {
//     const { staffId, status } = req.body;
//     if (!staffId || !status) {
//       return res.status(400).json({ message: "StaffId or status not provided" });
//     }
//     const staff = await Staff.findById(staffId)
//     if (!staff) {
//       return res.status(404).json({ message: "staff not found" })
//     }
//     staff.status = status
//     await staff.save()
//     res.status(200).json({ message: "staff status updated successfully" })
//   } catch (error) {
//     console.error("error updating staff status:", error.message)
//     return res.status(500).json({ message: "error updating status" })
//   }
// }


// export const getStaffById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const staff = await Staff.findById(id);
//     if (!staff) {
//       return res.status(404).json({ message: 'Staff not found' });
//     }

//     res.status(200).json(staff);
//   } catch (error) {
//     console.error('Error fetching staff:', error);
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };
// export const updateStaff = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const {
//       firstName,
//       lastName,
//       email,
//       contact,
//       qualification,
//       post,
//       password, // optional
//     } = req.body;

//     const updatedFields = {
//       firstName,
//       lastName,
//       email,
//       contact,
//       qualification,
//       post,
//     };

//     // Handle password update if provided
//     if (password) {
//       const hashedPassword = await bcrypt.hash(password, 10);
//       updatedFields.password = hashedPassword;

//       // Update password in loginData too
//       const staff = await Staff.findById(id);
//       if (staff && staff.commonKey) {
//         await loginData.findByIdAndUpdate(staff.commonKey, {
//           passWord: hashedPassword,
//         });
//       }
//     }

//     // Handle profile picture update if provided
//     if (req.file && req.file.filename) {
//       updatedFields.dp = req.file.filename;
//     }

//     const updatedStaff = await Staff.findByIdAndUpdate(id, updatedFields, {
//       new: true,
//     });

//     if (!updatedStaff) {
//       return res.status(404).json({ message: 'Staff not found' });
//     }

//     res.status(200).json({ message: 'Staff updated successfully', staff: updatedStaff });
//   } catch (error) {
//     console.error('Error updating staff:', error);
//     res.status(500).json({ message: 'Failed to update staff', error: error.message });
//   }
// };