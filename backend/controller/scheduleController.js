import Schedule from "../models/schedule.js";

// Get all schedules for a specific project
export const getSchedulesByProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const schedules = await Schedule.find({ projectId }).sort({ startDate: 1 });
    res.status(200).json(schedules);
  } catch (error) {
    console.error('Error fetching schedules:', error);
    res.status(500).json({ message: 'Failed to get schedules' });
  }
};

// Add a new schedule
export const addSchedule = async (req, res) => {
    const {projectId}= req.params
  const { title, description, startDate, endDate, daysNeeded } = req.body;
console.log(req.body);

  try {
    const newSchedule = new Schedule({
      title,
      startDate,
      endDate,
      daysNeeded,
      projectId
    });

    const savedSchedule = await newSchedule.save();
    res.status(201).json(savedSchedule);
  } catch (error) {
    console.error('Error adding schedule:', error);
    res.status(500).json({ message: 'Failed to add schedule' });
  }
};

// Update schedule by ID
export const updateSchedule = async (req, res) => {
  const { projectId, scheduleId } = req.params;
  const updateData = req.body;

  try {
    const updatedSchedule = await Schedule.findOneAndUpdate(
      { _id: scheduleId, projectId },
      updateData,
      { new: true }
    );

    if (!updatedSchedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.status(200).json(updatedSchedule);
  } catch (error) {
    console.error('Error updating schedule:', error);
    res.status(500).json({ message: 'Failed to update schedule' });
  }
};


// Delete schedule by ID
export const deleteSchedule = async (req, res) => {
  const { projectId, scheduleId } = req.params;
console.log(req.params);

  try {
    const deletedSchedule = await Schedule.findOneAndDelete({
      _id: scheduleId,
      projectId
    });

    if (!deletedSchedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.status(200).json({ message: 'Schedule deleted successfully' });
  } catch (error) {
    console.error('Error deleting schedule:', error);
    res.status(500).json({ message: 'Failed to delete schedule' });
  }
};



// Get all schedules for a specific project and populate project details
// export const getSchedules = async (req, res) => {


//   try {
//     const schedules = await Schedule.find( )
//       .populate('projectId') // This assumes projectId is a reference field in Schedule model
//       .sort({ startDate: 1 });

//     res.status(200).json(schedules);
//   } catch (error) {
//     console.error('Error fetching schedules:', error);
//     res.status(500).json({ message: 'Failed to get schedules' });
//   }
// };


export const getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('projectId')
      .sort({ startDate: 1 });

    // Group schedules by projectId
    const grouped = {};

    schedules.forEach((schedule) => {
      const projectId = schedule.projectId._id.toString();

      if (!grouped[projectId]) {
        grouped[projectId] = {
          project: schedule.projectId,
          schedules: [],
        };
      }

      grouped[projectId].schedules.push(schedule);
    });

    // Convert grouped object to array
    const result = Object.values(grouped);

    res.status(200).json(result);
  } catch (error) {
    console.error('Error fetching schedules:', error);
    res.status(500).json({ message: 'Failed to get schedules' });
  }
};