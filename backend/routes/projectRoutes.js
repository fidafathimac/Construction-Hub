import express from 'express';
import { upload } from '../multer.js';
import { getProjectsByClient } from '../controller/projectController.js';
import path from 'path';
import { Project } from '../models/projectmodel.js';
import { getProjectById } from '../controller/projectController.js';
import { createProject } from '../controller/projectController.js';
import { getAllProjects } from '../controller/projectController.js';
import { updateProject } from '../controller/projectController.js';
import { updateProjectPayment } from '../controller/projectController.js';
import { generateReceipt } from '../controller/projectController.js';
import { getReceiptsForProject } from '../controller/projectController.js';
const projectRouter = express.Router();
projectRouter.get('/project/:projectId', getProjectById);
projectRouter.post('/',upload.single('projectImage'), createProject);
projectRouter.get('/', getAllProjects);
// projectRouter.get('/clientproject/:id',getProjectsByClient)
// backend/routes/projectRoutes.js
projectRouter.put('/:projectId', updateProject);
projectRouter.put("/:projectId/payment", updateProjectPayment);
projectRouter.post("/:projectId/receipt", generateReceipt);
projectRouter.get('/:projectId/receipt',getReceiptsForProject)
// Download a single receipt PDF
projectRouter.get('/:projectId/receipt/:receiptId', async (req, res) => {
    try {
      const { projectId, receiptId } = req.params;
      const project = await Project.findById(projectId);
  
      const receipt = project?.receipts.find(r => r._id.toString() === receiptId);
      if (!receipt) {
        return res.status(400).json({ error: 'Receipt not found.' });
      }
  
      const filePath = path.resolve('public', `.${receipt.receiptPath}`); // ✔ resolves full absolute path
res.download(filePath, `receipt-${receiptId}.pdf`);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Error downloading receipt.' });
    }
  });
export default projectRouter;