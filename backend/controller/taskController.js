// controllers/taskController.js

import { Task } from "../models/Task.js";

export const createTask = async (req, res) => {
  try {
    const { project, title, description, assignedTo,  dueDate } = req.body;

    const task = new Task({
      project,
      title,
      description,
      assignedTo,
      
      dueDate,
      
    });

    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const getTasksForProject = async (req, res) => {
    try {
      const tasks = await Task.find({ project: req.params.id }).populate('assignedTo');
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  

  // Get all tasks assigned to a specific staff member
export const getTasksForStaff = async (req, res) => {
  try {
    const { staffId } = req.params;
console.log(staffId);

    const tasks = await Task.find({ assignedTo: staffId })
      .populate('project', 'projectName') // if you want project name
      .sort({ dueDate: 1 });

    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks for staff:', error);
    res.status(500).json({ message: 'Failed to fetch staff tasks', error: error.message });
  }
};



export const uploadDesign = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { description } = req.body;
console.log(req.files);

    // Get uploaded files
    const exteriorDesign = req.files['exteriorImage']?.[0]?.filename || null;
    const interiorDesign = req.files['interiorImage']?.[0]?.filename || null;
    

    // Prepare update object
    const designEntry = {
      description,
      exteriorDesign,
      interiorDesign,
      uploadedAt: new Date(),
    };

    // Push new design update to task
    const task = await Task.findByIdAndUpdate(
      taskId,
      {
        $push: { designUpdates: designEntry },
        $set: { status: 'in-progress' }
      },
      { new: true }
    );

    res.status(200).json({ message: 'Design uploaded successfully', task });
  } catch (error) {
    console.error('Upload design error:', error);
    res.status(500).json({ message: 'Failed to upload design', error: error.message });
  }
};

export const markTaskAsComplete = async (req, res) => {
  try {
    const { taskId } = req.params;
    

    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { status: 'completed' },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ message: 'Task marked as complete', task: updatedTask });
  } catch (error) {
    console.error('Error marking task complete:', error);
    res.status(500).json({ message: 'Failed to mark task as complete', error: error.message });
  }
};


export const getTaskUpdates = async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(400).json({ message: 'Task not found' });
    }

    res.status(200).json({
      updates: task.designUpdates
    });
  } catch (error) {
    console.error('Error fetching task updates:', error);
    res.status(500).json({ message: 'Failed to fetch task updates', error: error.message });
  }
};



export const addTaskFeedback = async (req, res) => {
  const { taskId, updateIndex } = req.params;
  const { feedback } = req.body;

  if (!feedback || feedback.trim() === '') {
    return res.status(400).json({ message: 'Feedback is required.' });
  }

  try {
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (!task.designUpdates[updateIndex]) {
      return res.status(404).json({ message: 'Design update not found' });
    }

    task.designUpdates[updateIndex].feedback = feedback;
    await task.save();

    res.status(200).json({ message: 'Feedback added successfully' });
  } catch (err) {
    console.error('Error adding feedback:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


export const makePayment = async (req, res) => {
  try {
    const { taskId } = req.params;

    // Update task with isPaid true and set payment date
    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      {
        $set: {
          isPaid: true,
          status:'completed',
          paidAt: new Date(),
        },
      },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({
      message: 'Payment successful and task updated',
      task: updatedTask,
    });
  } catch (error) {
    console.error('Payment error:', error);
    res.status(500).json({ message: 'Payment failed', error: error.message });
  }
};




export const uploadMonthlyReport = async (req, res) => {
  try {
    const { taskId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filename = req.file.filename;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const monthlyReport = {
      filename,
      uploadedAt: new Date(),
    };

    task.monthlyReports.push(monthlyReport);
    await task.save();

    return res.status(200).json({ message: 'Monthly report added successfully' });
  } catch (error) {
    console.error('Error uploading monthly report:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


// function to add the time of visit site

export const addVisitSchedule = async (req, res) => {
  try {
    const { taskId } = req.params
    const { date } = req.body
    if (!date) {
      return res.status(400).json({ message:"date is required" })
    }
    const task = await Task.findById(taskId)
    if (!task) {
      return res.status(404).json({ message: "task not found" })
    }
    task.visitSchedule.push({ date })
    await task.save()
    return res.status(201).json({ message: "visit schedule added successfully" })
  } catch (error) {
    console.error("error adding the visit schedule: ", error.message)
    return res.status(500).json({ message: "error adding the visit schedule" })
  }
}


// function to add the team members

export const addTeamMembers = async(req, res) => {
  try {
    const { taskId } = req.params
    const { designation, name, contact } = req.body
    if (!designation || !name || !contact) {
      return res.status(400).json({ message: "designation and name are required" })
    }
    const task = await Task.findById(taskId)
    if (!task) {
      return res.status(404).json({ message: "task not found" })
    }
    task.TeamMembers.push({ designation, name, contact })
    await task.save()
    return res.status(200).json({ message: "team members added successfully"})
  } catch (error) {
    console.error("error adding the team members: ", error.message)
    return res.status(500).json({ message: "error adding the team members" })
  }
}


// export const getMonthlyReportsByProject = async (req, res) => {
//   try {
//     const { projectId } = req.params;

//     // Find all tasks for the given project
//     const tasks = await Task.find({ project: projectId }, 'title monthlyReports');

//     // Extract reports with task titles for context
//     const reports = tasks.map(task => ({
//       taskTitle: task.title,
//       monthlyReports: task.monthlyReports
//     }));

//     res.status(200).json({ reports });
//   } catch (error) {
//     console.error('Error fetching monthly reports:', error.message);
//     res.status(500).json({ message: 'Failed to fetch monthly reports', error: error.message });
//   }
// };
// export const getMinutesByProject = async (req, res) => {
//   try {
//     const { projectId } = req.params;

//     const tasks = await Task.find({ project: projectId }, 'minutes');

//     // Flatten all minutes arrays from each task
//     const allMinutes = tasks.flatMap(task => task.minutes);

//     res.status(200).json({ minutes: allMinutes });
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to fetch minutes', error: error.message });
//   }
// };

// export const getTeamMembersByProject = async (req, res) => {
//   try {
//     const { projectId } = req.params;
//     const tasks = await Task.find({ project: projectId }, 'title TeamMembers');
//     const team = tasks.map(task => ({
//       taskTitle: task.title,
//       TeamMembers: task.TeamMembers
//     }));
//     res.status(200).json({ team });
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to fetch team members', error: error.message });
//   }
// };

// Get Monthly Reports by Project — returns a flat array of all reports
export const getMonthlyReportsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const tasks = await Task.find({ project: projectId }, 'monthlyReports');

    const allReports = tasks.flatMap(task => task.monthlyReports);

    res.status(200).json({ reports: allReports });
  } catch (error) {
    console.error('Error fetching monthly reports:', error.message);
    res.status(500).json({ message: 'Failed to fetch monthly reports', error: error.message });
  }
};

// Get Minutes by Project — already correct
export const getMinutesByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const tasks = await Task.find({ project: projectId }, 'minutes');

    const allMinutes = tasks.flatMap(task => task.minutes);

    res.status(200).json({ minutes: allMinutes });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch minutes', error: error.message });
  }
};

// Get Team Members by Project — returns a flat array of all team members
export const getTeamMembersByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const tasks = await Task.find({ project: projectId }, 'TeamMembers');

    const allTeamMembers = tasks.flatMap(task => task.TeamMembers);

    res.status(200).json({ team: allTeamMembers });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch team members', error: error.message });
  }
};
export const getTimeSheduleByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const tasks = await Task.find({ project: projectId }, 'visitSchedule');
    const shedule = tasks.flatMap(task => task.visitSchedule);
    res.status(200).json({ shedule });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch time schedule', error: error.message });
  }
};


export const uploadMinutesReport = async (req, res) => {
  try {
    const { taskId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filename = req.file.filename;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const minutes = {
      filename,
      uploadedAt: new Date(),
    };

    task.minutes.push(minutes);
    await task.save();

    return res.status(200).json({ message: 'Monthly report added successfully' });
  } catch (error) {
    console.error('Error uploading monthly report:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};