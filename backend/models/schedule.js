import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project', // Assuming you have a 'Project' model for reference
    required: true
  },
  title: {
    type: String,
    required: true
  },
  
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  daysNeeded: {
    type: Number, // The number of days needed for the task or project schedule
    required: true
  },
  status:{
    type:String,
    default:"pending"
  }
}, { timestamps: true }); // Optionally, you can add timestamps if you need createdAt and updatedAt fields

 const Schedule = mongoose.model('Schedule', scheduleSchema);
 export default Schedule