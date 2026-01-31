
// export default DashboardLayout;
import React from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { FaHome, FaUsers, FaClipboardList, FaSignOutAlt } from 'react-icons/fa';

const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex">
      {/* Fixed Sidebar */}
      <div
        className="bg-light border-end p-3 position-fixed top-0 start-0 vh-100"
        style={{ width: '250px', zIndex: 1000 }}
      >
        <h4 className="mb-4 fw-bold">Staff Panel</h4>
        <Nav className="flex-column gap-3">
          <Nav.Link href="/staffhome"><FaHome className="me-2" /> Dashboard</Nav.Link>
          <Nav.Link href="/StaffViewSchedule"><FaUsers className="me-2" /> ProjectShedule</Nav.Link>
          <Nav.Link href="/stafftasks"><FaClipboardList className="me-2" /> Task</Nav.Link>
          <Nav.Link href="/" className="text-danger mt-5"><FaSignOutAlt className="me-2" /> Logout</Nav.Link>
        </Nav>
      </div>

      {/* Main Content (with left margin to avoid overlapping fixed sidebar) */}
      <div className="flex-grow-1" style={{ marginLeft: '250px' }}>
        <Navbar bg="white" className="shadow-sm px-4">
          <Navbar.Brand className="fw-bold">Welcome !</Navbar.Brand>
          <Navbar.Collapse className="justify-content-end" />
        </Navbar>

        <div className="p-4 bg-light min-vh-100">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
