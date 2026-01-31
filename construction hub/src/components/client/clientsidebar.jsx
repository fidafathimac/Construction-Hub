import React from 'react'
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../clientstyle.css'
function Clientsidebar() {
  return (
    <div className="sidebar">
      <h4>Client Panel</h4>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Profile
        </Nav.Link>
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
         Portfolio
        </Nav.Link>
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
        Client
        </Nav.Link>
        {/* <Nav.Link as={Link} to="/assign-task" className={location.pathname === '/assign-task' ? 'nav-link active' : 'nav-link'}>
          Assign Task
        </Nav.Link> */}
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          View Projects
        </Nav.Link>
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Reports
        </Nav.Link>
        {<Nav.Link as={Link} to="/Clientcomplaints" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Complaints
        </Nav.Link>}
        
        { <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Payment
        </Nav.Link> }
        { <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Project team
        </Nav.Link> }
        
      </Nav>
    </div>
  );
};

  


export default Clientsidebar