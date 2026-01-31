import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Row, Col, Container, Button } from 'react-bootstrap';
// import AdminNav from './AdminNav';
// import AdminSidebar from './AdminSidebar';
import { Link } from 'react-router-dom';
import AdminNav from './navbar';
import AdminSidebar from './sidebar';

const AllClients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/admin/allclients');
        console.log(response);
        
        setClients(response.data.clients);
      } catch (error) {
        console.error('Failed to fetch clients:', error);
      }
    };

    fetchClients();
  }, []);

  const handleDelete = async (clientId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this client?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8000/api/client/${clientId}`);
      setClients(prevClients => prevClients.filter(client => client._id !== clientId));
    } catch (error) {
      console.error('Failed to delete client:', error);
    }
  };

  return (
    <>
      <AdminNav />
      <div style={{ display: 'flex' }}>
        <AdminSidebar />
        <Container className="mt-5">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mb-4">
            <h3 className="text-warning fw-bold m-0">All Registered Clients</h3>
            <Link to="/clientreg">
              <Button variant="warning" className="fw-bold shadow-sm px-4 py-2">
                + Add Client
              </Button>
            </Link>
          </div>

          <Row>
            {clients.map((client, index) => (
              <Col key={index} md={4} className="mb-4">
                <Card className="shadow-sm">
                  {client.profilephoto && (
                    <Card.Img
                      variant="top"
                      src={`http://localhost:8000/uploads/clients/${client.profilephoto}`}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  )}
                  <Card.Body>
                    <Card.Title>{client.firstName} {client.lastName}</Card.Title>
                    <Card.Text>
                      <strong>Email:</strong> {client.email} <br />
                      <strong>Contact:</strong> {client.contactnumber} <br />
                      <strong>Place:</strong> {client.place}
                    </Card.Text>

                    <div className="d-flex justify-content-between mt-3">
                      <Link to={`/editclient/${client._id}`}>
                        <Button variant="outline-primary" size="sm">Edit</Button>
                      </Link>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(client._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default AllClients;