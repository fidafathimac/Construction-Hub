import React from 'react'
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../sidebar.css'
function Staffsidebar() {
  return (
    <div className="sidebar">
      <h4>Staff Panel</h4>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Profile
        </Nav.Link>
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
         View work
        </Nav.Link>
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
        Upload
        </Nav.Link>
        {/* <Nav.Link as={Link} to="/assign-task" className={location.pathname === '/assign-task' ? 'nav-link active' : 'nav-link'}>
          Assign Task
        </Nav.Link> */}
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Schedule
        </Nav.Link>
        <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Reports
        </Nav.Link>
        {<Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
        Add team
        </Nav.Link>}
        
        { <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Feedback
        </Nav.Link> }
        {/* { <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
          Project team
        </Nav.Link> } */}
        
      </Nav>
    </div>
  );
};
    

export default Staffsidebar