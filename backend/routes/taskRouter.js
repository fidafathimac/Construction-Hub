import express from 'express'
import { addTaskFeedback, addTeamMembers, addVisitSchedule, createTask, getMinutesByProject, getMonthlyReportsByProject, getTasksForProject, getTasksForStaff, getTaskUpdates, getTeamMembersByProject, getTimeSheduleByProject, makePayment, markTaskAsComplete, uploadDesign, uploadMinutesReport, uploadMonthlyReport } from '../controller/taskController.js';
import { upload } from '../multer.js';


const Taskrouter = express.Router();
Taskrouter.post('/',createTask)
Taskrouter.get('/:id',getTasksForProject)
Taskrouter.get('/tasks/:staffId', getTasksForStaff);

Taskrouter.post(
    '/add-designs/:taskId',
    upload.fields([
      { name: 'exteriorImage', maxCount: 1 },
      { name: 'interiorImage', maxCount: 1 }
    ]),
    uploadDesign
  );

Taskrouter.get('/updates/:taskId',getTaskUpdates)

Taskrouter.post('/:taskId/feedback/:updateIndex', addTaskFeedback);
Taskrouter.post('/payment/:taskId',makePayment)
Taskrouter.patch('/:taskId',markTaskAsComplete)
Taskrouter.post('/add-monthly-report/:taskId', upload.single('monthlyReport'), uploadMonthlyReport);
Taskrouter.post('/visit/:taskId', addVisitSchedule)
Taskrouter.post('/add-manpower/:taskId', addTeamMembers)
Taskrouter.post('/send-minutes/:taskId',upload.single('minutes'),uploadMinutesReport)
// routes/task.js or routes/project.js
Taskrouter.get('/:projectId/monthly-reports', getMonthlyReportsByProject);
Taskrouter.get('/:projectId/minutes', getMinutesByProject);
Taskrouter.get('/:projectId/team', getTeamMembersByProject);

Taskrouter.get('/:projectId/schedule', getTimeSheduleByProject);
export default Taskrouter