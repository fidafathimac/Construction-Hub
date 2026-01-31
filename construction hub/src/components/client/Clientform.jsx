import React, { useState } from 'react';
import { Form, Button, Card, Container } from 'react-bootstrap';
import axios from 'axios';
// import AdminNav from './AdminNav';
// import AdminSidebar from './AdminSidebar';
import { useNavigate } from 'react-router-dom';
import AdminNav from '../navbar';
import AdminSidebar from '../sidebar';

const RegisterClient = () => {
  const [client, setClient] = useState({
    firstName: '',
    lastName: '',
    place: '',
    email: '',
    contactnumber: '',
    password: '',
  });

  const [profilephoto, setprofilephoto] = useState(null);
  const [validated, setValidated] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
  };

  const handleprofilephotoChange = (e) => {
    setprofilephoto(e.target.files[0]);
  };

  // Validation helpers
  const isValidName = (name) => /^[A-Za-z ]+$/.test(name.trim());
  const isValidPhone = (phone) => /^\d{10}$/.test(phone);
  const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);

  const isValidPassword = (password) =>
    /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[\W_]).{8,}$/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (
      !form.checkValidity() ||
      !isValidPhone(client.contactnumber) ||
      !isValidEmail(client.email) ||
      // !isValidPassword(client.password) ||
      !isValidName(client.firstName) ||
      !isValidName(client.lastName)
    ) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const formData = new FormData();
    for (const key in client) {
      formData.append(key, client[key]);
    }
    if (profilephoto) {
      formData.append('profilephoto', profilephoto);
    }

    try {
      const response = await axios.post('http://localhost:8000/api/admin/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log(response);
      alert('Client registered successfully!');
      navigate('/clients');
      setClient({ firstName: '', lastName: '', place: '', email: '', contactnumber: '', password: '' });
      setprofilephoto(null);
      setValidated(false);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed');
    }
  };

  return (
    <>
      <AdminNav />
      <div style={{ display: 'flex' }}>
        <AdminSidebar />
        <Container className="d-flex justify-content-center align-items-center min-vh-100 my-3">
          <Card style={{ maxWidth: '400px', width: '100%' }} className="p-4 shadow">
            <h3 className="text-center text-warning fw-bold mb-4">Register Client</h3>
            <Form noValidate validated={validated} onSubmit={handleSubmit} encType="multipart/form-data">
              <Form.Group className="mb-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  required
                  name="firstName"
                  value={client.firstName}
                  onChange={handleChange}
                  isInvalid={validated && !isValidName(client.firstName)}
                />
                <Form.Control.Feedback type="invalid">
                  First name must only contain letters and spaces.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  required
                  name="lastName"
                  value={client.lastName}
                  onChange={handleChange}
                  isInvalid={validated && !isValidName(client.lastName)}
                />
                <Form.Control.Feedback type="invalid">
                  Last name must only contain letters and spaces.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Place</Form.Label>
                <Form.Control
                  required
                  name="place"
                  value={client.place}
                  onChange={handleChange}
                />
                <Form.Control.Feedback type="invalid">Place is required.</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email (Username)</Form.Label>
                <Form.Control
                  required
                  type="email"
                  name="email"
                  value={client.email}
                  onChange={handleChange}
                  isInvalid={validated && !isValidEmail(client.email)}
                />
                <Form.Control.Feedback type="invalid">
                  Please enter a valid email address.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>contactnumber No</Form.Label>
                <Form.Control
                  required
                  type="tel"
                  name="contactnumber"
                  value={client.contactnumber}
                  onChange={handleChange}
                  isInvalid={validated && !isValidPhone(client.contactnumber)}
                />
                <Form.Control.Feedback type="invalid">
                  contactnumber number must be exactly 10 digits.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  required
                  type="password"
                  name="password"
                  value={client.password}
                  onChange={handleChange}
                  // isInvalid={validated && !isValidPassword(client.password)}
                />
                <Form.Control.Feedback type="invalid">
                  Password must be at least 8 characters long, include uppercase, lowercase, number, and special character.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Upload profilephoto</Form.Label>
                <Form.Control type="file" name="profilephoto" accept="profilephoto/*" required onChange={handleprofilephotoChange} />
              </Form.Group>

              <Button type="submit" variant="warning" className="w-100 fw-bold">
                Register
              </Button>
            </Form>
          </Card>
        </Container>
      </div>
    </>
  );
};

export default RegisterClient;