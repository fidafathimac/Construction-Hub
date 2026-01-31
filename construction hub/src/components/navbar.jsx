// src/components/Navbar.js
import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';

const AdminNav = () => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container fluid>
        <Navbar.Brand>Construction Portal</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#profile">Profile</Nav.Link>
          <Nav.Link href="/">Logout</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default AdminNav;