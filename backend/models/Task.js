import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  title: { type: String, required: true },
  description: String,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff' // or 'Staff'
  },
  isPaid:{type:Boolean,default:false},
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },  designUpdates: [
    {
      description: String,
      exteriorDesign: String,  // image filename or URL
      interiorDesign: String,  // image filename or URL
      uploadedAt: { type: Date, default: Date.now },
      feedback: {
        type: String, // you can also make this an array if you want multiple feedbacks
        default: ''
      }
    }
  ],
  dueDate: Date,

  monthlyReports: [
    {
      filename: String,             
      uploadedAt: { type: Date, default: Date.now },
    }
  ],
  minutes: [
    {
      filename: String,             
      uploadedAt: { type: Date, default: Date.now },
    }
  ],

  visitSchedule: [
    {
      date: Date,                   
      updatedAt: { type: Date, default: Date.now }
    }
  ],

  TeamMembers: [
    {
      designation: {
        type: String,
        enum: ['Architecture', 'Site Engineer', 'Supervisor', 'Labour', 'Contracter', 'Plumber', 'Electrician', 'Carpentar', 'Painter']
      },
      name: {
        type: String,
        required: true
      },
      contact: {
        type: String,
        required: true
      },
    }
  ]

}, { timestamps: true });

export const Task = mongoose.model('Task', taskSchema);