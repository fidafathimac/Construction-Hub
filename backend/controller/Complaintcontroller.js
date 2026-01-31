import Complaint from "../models/Complaint.js";

export const createComplaint = async (req, res) => {
  try {
    console.log(req.body);
    
    const { clientId, complaintText } = req.body;
    const image = req.file ? req.file.filename : null;

    const complaint = new Complaint({
      clientId,
      complaintText,
      image,
    });

    const savedComplaint = await complaint.save();
    res.status(201).json(savedComplaint);
  } catch (error) {
    console.error('Error creating complaint:', error.message);
    res.status(400).json({ message: 'Failed to create complaint', error: error.message });
  }
};