import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Loginpage from './components/Loginpage'
import Clientform from './components/client/Clientform'
import ProjectPage from './components/ProjectPage'
import Editproject from './components/Editproject'
import { Route, Routes } from 'react-router-dom'
import Viewclient from './components/Viewclient'
import Viewstaff from './components/Viewstaff'
import Viewproject from './components/Viewproject'
import Viewcomplaints from './components/Viewcomplaints'
import AdminDashboard from './components/AdminDashboard'

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AllStaff from './components/allstafs'
import AllClients from './components/Allclients'
import AdminViewProject from './components/Adminviewproject'
import Addproject from './components/AdminaddProject'
import EditStaff from './components/Editstaff'
import Editclient from './components/Editclient'
import Clienthome from './components/client/Clienthome'
import AdminViewTasks from './components/AdminViewTasks'
import ProjectSchedule from './components/ProjectSchedule'
import StaffForm from './components/staff/StaffForm'
import Staffhome from './components/staff/Staffhome'
import StaffTasks from './components/staff/stafftasks'
import StaffViewShedule from './components/staff/StaffViewSchedule'
import Clientcomplaints from './components/client/Clientcomplaints'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Loginpage/>
      <StaffForm/>
      <Clientform></Clientform>
    <ProjectPage/>
    <Editproject></Editproject> */}
    <Routes>
      <Route path='/' element={<Loginpage/>}></Route>
      <Route path='/clientreg' element={<Clientform/>}></Route>
      <Route path='/staffreg' element={<StaffForm/>}></Route>
      <Route path='/project' element={<ProjectPage/>}></Route>
      <Route path='/editproject' element={<Editproject/>}></Route>
      <Route path='/Viewclient' element={<Viewclient/>}></Route>
      <Route path='/Viewstaff' element={<Viewstaff/>}></Route>
      <Route path='/Viewproject' element={<Viewproject/>}></Route>
      <Route path='/Viewcomplaints' element={<Viewcomplaints/>}></Route>
      <Route path='/admin' element={<AdminDashboard/>}/>
      <Route path='/allstaff' element={<AllStaff/>}/>
      <Route path='/allclients' element={<AllClients/>}/>
      <Route path='/adminviewproject' element={<AdminViewProject/>}/>
      <Route path='/adminaddproject' element={<Addproject/>}/>
      <Route path='/editstaff/:id' element={<EditStaff/>}/>
      <Route path='/editclient/:id' element={<Editclient/>}/>
      <Route path='/Clienthome' element={<Clienthome/>}/>
      <Route path='/Staffhome' element={<Staffhome/>}/>
      <Route path='/projects/:projectId/tasks' element={<AdminViewTasks/>}/>
      <Route path='/projects/:projectId/schedule' element={<ProjectSchedule/>}/>
      <Route path='/stafftasks' element={<StaffTasks/>}/>
      <Route path='/StaffViewSchedule' element={<StaffViewShedule/>}/>
      <Route path='/Clientcomplaints' element={<Clientcomplaints/>}/>
      

      {/* staff pages  */}
      
    </Routes>
    </>
    
  )
}

export default App
