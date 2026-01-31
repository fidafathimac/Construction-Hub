import React, { useState } from 'react';
import { Form, Button, Card, Container } from 'react-bootstrap';
import axios from 'axios';
// import AdminNav from './AdminNav';
// import AdminSidebar from './AdminSidebar';
import { useNavigate } from 'react-router-dom';
import AdminNav from '../navbar';
import AdminSidebar from '../sidebar';

const StaffForm = () => {
  const [staff, setStaff] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    qualification: '',
    post: '',
    password: '',
  });

  const [staffImage, setStaffImage] = useState(null);
  const [validated, setValidated] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setStaff({ ...staff, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setStaffImage(e.target.files[0]);
  };

  // Validation helpers
  const isValidName = (name) => /^[A-Za-z ]+$/.test(name.trim());
  const isValidPhone = (phone) => /^\d{10}$/.test(phone);
  const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
  // const isValidPassword = (password) =>
  //   /^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[\W_]).{8,}$/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (
      !form.checkValidity() ||
      !isValidName(staff.firstName) ||
      !isValidName(staff.lastName) ||
      !isValidPhone(staff.contact) ||
      !isValidEmail(staff.email) ||
      // !isValidPassword(staff.password) ||
      !staffImage
    ) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const formData = new FormData();
    for (const key in staff) {
      formData.append(key, staff[key]);
    }
    formData.append('staffImage', staffImage);

    try {
      const response = await axios.post('http://localhost:8000/api/staff/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      alert('Staff registered successfully!');
      navigate('/');
      setStaff({
        firstName: '',
        lastName: '',
        email: '',
        contact: '',
        qualification: '',
        post: '',
        password: '',
      });
      setStaffImage(null);
      setValidated(false);
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed');
    }
  };

  return (
    <>
      <AdminNav />
      <div style={{ display: 'flex' }}>
        <AdminSidebar />
        <Container className="d-flex justify-content-center align-items-center min-vh-100 m-5">
          <Card style={{ maxWidth: '400px', width: '100%' }} className="p-4 card-style">
            <h3 className="text-center text-warning fw-bold mb-4">Register Staff</h3>
            <Form noValidate validated={validated} onSubmit={handleSubmit} encType="multipart/form-data">
              <Form.Group className="mb-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  required
                  name="firstName"
                  value={staff.firstName}
                  onChange={handleChange}
                  isInvalid={validated && !isValidName(staff.firstName)}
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
                  value={staff.lastName}
                  onChange={handleChange}
                  isInvalid={validated && !isValidName(staff.lastName)}
                />
                <Form.Control.Feedback type="invalid">
                  Last name must only contain letters and spaces.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email (Username)</Form.Label>
                <Form.Control
                  required
                  type="email"
                  name="email"
                  value={staff.email}
                  onChange={handleChange}
                  isInvalid={validated && !isValidEmail(staff.email)}
                />
                <Form.Control.Feedback type="invalid">
                  Enter a valid Gmail address (e.g., user@gmail.com).
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Contact No</Form.Label>
                <Form.Control
                  required
                  type="tel"
                  name="contact"
                  value={staff.contact}
                  onChange={handleChange}
                  isInvalid={validated && !isValidPhone(staff.contact)}
                />
                <Form.Control.Feedback type="invalid">
                  Contact number must be exactly 10 digits.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Qualification</Form.Label>
                <Form.Control
                  required
                  name="qualification"
                  value={staff.qualification}
                  onChange={handleChange}
                />
                <Form.Control.Feedback type="invalid">
                  Qualification is required.
                </Form.Control.Feedback>
              </Form.Group>

              {/* <Form.Group className="mb-3">
                <Form.Label>Post</Form.Label>
                <Form.Control
                  required
                  name="post"
                  value={staff.post}
                  onChange={handleChange}
                />
                <Form.Control.Feedback type="invalid">
                  Post is required.
                </Form.Control.Feedback>
              </Form.Group> */}
<Form.Group className="mb-3">
  <Form.Label>Post</Form.Label>
  <Form.Select
    required
    name="post"
    value={staff.post}
    onChange={handleChange}
    isInvalid={validated && !staff.post}
  >
    <option value="">Select Post</option>
    <option value="Architect">Architect</option>
    <option value="Civil Engineer">Civil Engineer</option>
    <option value="Structural Engineer">Structural Engineer</option>
    <option value="Site Supervisor">Site Supervisor</option>
    <option value="Project Manager">Project Manager</option>
    <option value="Construction Worker">Construction Worker</option>
    <option value="Quantity Surveyor">Quantity Surveyor</option>
    <option value="Electrician">Electrician</option>
    <option value="Plumber">Plumber</option>
    <option value="Safety Officer">Safety Officer</option>
    <option value="Foreman">Foreman</option>
    <option value="Draftsman">Draftsman</option>
  </Form.Select>
  <Form.Control.Feedback type="invalid">
    Post is required.
  </Form.Control.Feedback>
</Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  required
                  type="password"
                  name="password"
                  value={staff.password}
                  onChange={handleChange}
                  // isInvalid={validated && !isValidPassword(staff.password)}
                />
                {/* <Form.Control.Feedback type="invalid">
                  Password must be at least 8 characters, include uppercase, lowercase, number, and special character.
                </Form.Control.Feedback> */}
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Profile Picture (DP)</Form.Label>
                <Form.Control
                  type="file"
                  name="staffImage"
                  accept="image/*"
                  onChange={handleImageChange}
                  isInvalid={validated && !staffImage}
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Please upload a profile picture.
                </Form.Control.Feedback>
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

export default StaffForm;