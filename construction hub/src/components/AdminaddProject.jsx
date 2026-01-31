import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import AdminNav from './navbar';
import AdminSidebar from './sidebar';

function Addproject() {
  const [formData, setFormData] = useState({
    projectName: '',
    clientId: '',
    projectType: '',
    location: '',
    year: '',
    area: '',
    budget: '',
  });
  
  const [image, setImage] = useState(null);
  console.log(formData,image);
  const [clients, setClients] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/admin/allclients');
        // console.log(res);
        
        setClients(res.data.clients);
      } catch (err) {
        console.error('Error fetching clients:', err);
      }
    };
    fetchClients();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const data = new FormData();
    for (let key in formData) {
      data.append(key, formData[key]);
    }
    if (image) data.append('projectImage', image);

    try {
      const res = await axios.post('http://localhost:8000/api/admin/addproject', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
console.log(res);

      setSuccess('Project created successfully!');
      navigate('/adminviewproject');
      setError('');
      setFormData({
        projectName: '',
        clientId: '',
        projectType: '',
        location: '',
        year: '',
        area: '',
        budget: '',
      });
      setImage(null);
      setValidated(false);
    } catch (err) {
      console.error(err);
      setError('Failed to create project.');
      setSuccess('');
    }
  };

  // console.log(clients);
  

  return (
    <>
      <AdminNav />
      <div style={{ display: 'flex' }}>
        <AdminSidebar />
        <Container className="my-5">
          <Card className="p-4 shadow-sm">
            <h3 className="mb-4 text-warning">Create New Project</h3>
            {success && <Alert variant="success">{success}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form noValidate validated={validated} onSubmit={handleSubmit} encType="multipart/form-data">
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="projectName">
                    <Form.Label>Project Name</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      value={formData.projectName}
                      onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">Project Name is required.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
                 <Col md={6}>
                  <Form.Group controlId="clientId">
                    <Form.Label>Client Name</Form.Label>
                    <Form.Select
                      required
                      value={formData.clientId}
                      onChange={handleChange}
                    >
                      <option value="">Select a client</option>
                      {clients.map((client) => (
                        <option key={client._id} value={client._id}>
                          {client.firstname} {client.lastname}
                        </option>
                      ))}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">Please select a client.</Form.Control.Feedback>
                  </Form.Group>
                </Col> 
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="projectType">
                    <Form.Label>Project Type</Form.Label>
                    <Form.Select
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                    >
                      <option value="">Select type</option>
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Industrial</option>
                      <option>Mixed Use</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">Please select a project type.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="location">
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      value={formData.location}
                      onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">Location is required.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={4}>
                  <Form.Group controlId="year">
                    <Form.Label>Year</Form.Label>
                    <Form.Control
                      required
                      type="number"
                      value={formData.year}
                      onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">Year is required.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="area">
                    <Form.Label>Area (sq ft)</Form.Label>
                    <Form.Control
                      required
                      type="number"
                      value={formData.area}
                      onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">Area is required.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="budget">
                    <Form.Label>Budget ($)</Form.Label>
                    <Form.Control
                      required
                      type="number"
                      value={formData.budget}
                      onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">Budget is required.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group controlId="image" className="mb-3">
                <Form.Label>Project Image</Form.Label>
                <Form.Control
                  required
                  type="file"
                  onChange={handleImageChange}
                  accept="image/*"
                />
                <Form.Control.Feedback type="invalid">Image is required.</Form.Control.Feedback>
              </Form.Group>

              <Button variant="warning" type="submit" className="w-100 fw-bold">
                Create Project
              </Button>
            </Form>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default Addproject;