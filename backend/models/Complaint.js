import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
    complaintText: String,
    image: String,
    
    
  },
  { timestamps: true }
);

export default mongoose.model('Complaint', complaintSchema);