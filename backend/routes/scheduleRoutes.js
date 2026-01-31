// routes/scheduleRoutes.js
import express from 'express';
import { getSchedulesByProject, addSchedule, updateSchedule, deleteSchedule, getSchedules } from '../controller/scheduleController.js';

const scheduleRouter = express.Router();

// GET schedules by project ID
scheduleRouter.get('/:projectId', getSchedulesByProject);

// POST a new schedule
scheduleRouter.post('/:projectId', addSchedule);
scheduleRouter.put('/:projectId/schedule/:scheduleId', updateSchedule);
scheduleRouter.delete('/:projectId/schedule/:scheduleId', deleteSchedule);
scheduleRouter.get('/',getSchedules)
export default scheduleRouter;