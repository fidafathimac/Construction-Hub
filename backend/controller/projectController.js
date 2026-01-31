
import PDFDocument from 'pdfkit';
import { Readable } from 'stream';
import fs from 'fs';
import path from 'path';
import { Project } from '../models/projectmodel.js';


export const createProject = async (req, res) => {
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

// GET all projects
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate('client');
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET projects for a specific client
export const getProjectsByClient = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    
    const projects = await Project.find({ client: id });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// backend/controllers/projectController.js
export const updateProject = async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(
      req.params.projectId,
      req.body,
      { new: true }
    );
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update project." });
  }
};




export const updateProjectPayment = async (req, res) => {
  try {
    const { amountPaid } = req.body;
    const projectId = req.params.projectId;

    const project = await Project.findById(projectId).populate('client');
    if (!project) {
      return res.status(404).json({ error: "Project not found." });
    }

    const paid = parseFloat(amountPaid);
    project.paid = (project.paid || 0) + paid;
    project.balance = (project.budget - project.paid);
    project.status = project.balance <= 0 ? "Completed" : project.status;

    // Save receipt entry
    const receiptFileName = `receipt-${project._id}-${Date.now()}.pdf`;
    const receiptPath = `/receipts/${receiptFileName}`; // Or wherever you store

    project.receipts.push({
      amountPaid: paid,
      receiptPath,
    });

    await project.save();

    res.status(200).json({
      message: "Payment updated",
      balance: project.balance,
      status: project.status,
      receiptPath,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update payment." });
  }
};

// ✅ Generate Receipt PDF
// export const generateReceipt = async (req, res) => {
//   try {
//     const { amountPaid } = req.body;
//     const project = await Project.findById(req.params.projectId).populate('client');

//     if (!project) {
//       return res.status(404).json({ error: "Project not found." });
//     }

//     const doc = new PDFDocument();
//     const stream = new Readable().wrap(doc);

//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader(
//       'Content-Disposition',
//       `attachment; filename=receipt-${project._id}.pdf`
//     );

//     doc.fontSize(20).text("Payment Receipt", { align: 'center' });
//     doc.moveDown();
//     doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
//     doc.text(`Receipt No: ${Math.floor(100000 + Math.random() * 900000)}`);
//     doc.moveDown();

//     doc.text(`Client: ${project.client?.firstName} ${project.client?.lastName}`);
//     doc.text(`Project Name: ${project.projectName}`);
//     doc.text(`Project Type: ${project.projectType}`);
//     doc.text(`Location: ${project.location}`);
//     doc.text(`Year: ${project.year}`);
//     doc.text(`Budget: ₹${project.budget}`);
//     doc.text(`Amount Paid Now: ₹${amountPaid}`);
//     doc.text(`Total Paid: ₹${project.amountPaid}`);
//     doc.text(`Remaining Balance: ₹${project.balance}`);
//     doc.moveDown();
//     doc.text("Thank you for your payment!", { align: "center" });

//     doc.end();
//     stream.pipe(res);
//   } catch (error) {
//     console.error("Receipt generation error:", error);
//     res.status(500).json({ error: "Failed to generate receipt." });
//   }
// };


// GET all receipts for a specific project
export const getReceiptsForProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: "Project not found." });
    }

    const receipts = project.receipts || [];

    res.status(200).json(receipts);
  } catch (error) {
    console.error("Error fetching receipts:", error);
    res.status(500).json({ error: "Failed to retrieve receipts." });
  }
};


export const generateReceipt = async (req, res) => {
  try {
    const { amountPaid } = req.body;
    const project = await Project.findById(req.params.projectId).populate('client');

    if (!project) {
      return res.status(404).json({ error: "Project not found." });
    }

    // Generate unique filename using timestamp
    const timestamp = Date.now();
    const filename = `receipt-${project._id}-${timestamp}.pdf`;
    const filePath = path.join('public', 'receipts', filename); // Define the full file path

    // Ensure receipts folder exists
    fs.mkdirSync(path.dirname(filePath), { recursive: true });

    // Create write stream to save the PDF to disk
    const writeStream = fs.createWriteStream(filePath);

    // Set headers for browser download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${filename}`
    );

    // Create and stream PDF
    const doc = new PDFDocument();
    doc.pipe(writeStream); // Save to disk
    doc.pipe(res);         // Send to client

    doc.fontSize(20).text("Payment Receipt", { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
    doc.text(`Receipt No: ${Math.floor(100000 + Math.random() * 900000)}`);
    doc.moveDown();

    doc.text(`Client: ${project.client?.firstname} ${project.client?.lastname}`);
    doc.text(`Project Name: ${project.projectName}`);
    doc.text(`Project Type: ${project.projectType}`);
    doc.text(`Location: ${project.location}`);
    doc.text(`Year: ${project.year}`);
    doc.text(`Budget: ${project.budget}`);
    doc.text(`Amount Paid Now: ${amountPaid}`);
    doc.text(`Total Paid: ${project.paid}`);
    doc.text(`Remaining Balance: ${project.balance}`);
    doc.moveDown();
    doc.text("Thank you for your payment!", { align: "center" });

    doc.end();

    // Wait for the writeStream to finish before adding the receipt to the project
    writeStream.on('finish', async () => {
      try {
        // Save receipt entry to the project
        project.receipts.push({
          amountPaid: parseFloat(amountPaid),
          receiptPath: `/receipts/${filename}`,
        });

        // Update project with the new receipt
        await project.save();

        console.log('PDF successfully written to disk:', filePath);
      } catch (err) {
        console.error("Error saving receipt to project:", err);
      }
    });

    writeStream.on('error', (err) => {
      console.error('Error writing PDF to disk:', err);
    });

  } catch (error) {
    console.error("Receipt generation error:", error);
    res.status(500).json({ error: "Failed to generate receipt." });
  }
};



export const getProjectById = async (req, res) => {
  try {
    const { projectId } = req.params; // Extract projectId from URL params

    // Find the project by ID and populate the 'client' field
    const project = await Project.findById(projectId).populate('client');
    
    // If the project is not found, return a 404 error
    if (!project) {
      return res.status(404).json({ error: "Project not found." });
    }

    // Return the project data in the response
    res.status(200).json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    res.status(500).json({ error: "Failed to fetch project." });
  }
};