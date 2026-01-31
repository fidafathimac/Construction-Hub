import mongoose from 'mongoose';
const receiptSchema = new mongoose.Schema({
  amountPaid: Number,
  receiptPath: String,
  date: {
    type: Date,
    default: Date.now,
  },
});
const projectSchema = new mongoose.Schema({
  projectName: { type: String, required: true },
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true,
  },
  projectType: { type: String, required: true },
  location: { type: String, required: true },
  year: { type: Number, required: true },
  area: { type: Number, required: true },
  budget: { type: Number, required: true },
  status:{type:String,default:'pending'},
  image:{type:String},
  receipts: [receiptSchema],
  paid: {
    type: Number,
    default: 0,
  },
  balance: {
    type: Number,
    default: 0,
  },
  staffId:{type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff',}
}, { timestamps: true });

export const Project = mongoose.model('Project', projectSchema);