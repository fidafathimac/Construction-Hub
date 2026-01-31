import express from 'express';
import { upload } from '../multer.js';
import { getAllStaff, getStaffByLoginId, getstaffDashboardCounts } from '../controller/staffController.js';
const Staffrouter = express.Router();

Staffrouter.get('/all', getAllStaff);
Staffrouter.get('/staffhome/:loginId',getStaffByLoginId)
Staffrouter.get('/count/:staffId',getstaffDashboardCounts)
// router.delete('/:id',deleteStaff)
// router.put('/status', updateStaffStatus)
// router.get('/:id', getStaffById);
// router.put('/:id', upload.single('staffImage'), updateStaff);
export default Staffrouter;