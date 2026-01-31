// src/components/Sidebar.js
import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const AdminSidebar = () => {
  return (
    <div className="sidebar">
      <h4>Admin Panel</h4>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/admin" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Dashboard
        </Nav.Link>
        <Nav.Link as={Link} to="/allstaff" className={location.pathname === '/allstaff' ? 'nav-link active' : 'nav-link'}>
         Staff
        </Nav.Link>
        <Nav.Link as={Link} to="/allclients" className={location.pathname === '/clients' ? 'nav-link active' : 'nav-link'}>
        Client
        </Nav.Link>
        {/* <Nav.Link as={Link} to="/assign-task" className={location.pathname === '/assign-task' ? 'nav-link active' : 'nav-link'}>
          Assign Task
        </Nav.Link> */}
        <Nav.Link as={Link} to="/adminviewproject" className={location.pathname === '/view-tasks' ? 'nav-link active' : 'nav-link'}>
          Projects
        </Nav.Link>
        <Nav.Link as={Link} to="/admincomplaints" className={location.pathname === '/view-tasks' ? 'nav-link active' : 'nav-link'}>
          Complaints
        </Nav.Link>
        {/* <Nav.Link as={Link} to="/monthly-report" className={location.pathname === '/monthly-report' ? 'nav-link active' : 'nav-link'}>
          Monthly Report
        </Nav.Link> */}
        
        {/* <Nav.Link as={Link} to="/feedback" className={location.pathname === '/feedback' ? 'nav-link active' : 'nav-link'}>
          Feedback
        </Nav.Link> */}
      </Nav>
    </div>
  );
};

export default AdminSidebar;