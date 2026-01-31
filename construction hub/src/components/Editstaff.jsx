import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Container } from 'react-bootstrap';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import AdminSidebar from './sidebar';
import AdminNav from './navbar';
// import AdminNav from './AdminNav';
// import AdminSidebar from './AdminSidebar';

const EditStaff = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [staff, setStaff] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    qualification: '',
    post: '',
   
  });

  const [staffImage, setStaffImage] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/admin/editstaff/${id}`);
        console.log(res);
        
        const data = res.data.editstaff;
        setStaff({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          contact: data.contact,
          qualification: data.qualification,
          post: data.post,
          password: '', // optional: keep empty or fetch if safe
        });
        setExistingImage(data.imageUrl); // adjust field based on your API
        setLoading(false);
      } catch (err) {
        console.error(err);
        alert('Failed to fetch staff data');
        navigate('/allstaff');
      }
    };

    fetchStaff();
  }, [id, navigate]);

  const handleChange = (e) => {
    setStaff({ ...staff, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setStaffImage(e.target.files[0]);
  };

  const isValidName = (name) => /^[A-Za-z ]+$/.test(name.trim());
  const isValidPhone = (phone) => /^\d{10}$/.test(phone);
  const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
  

  const handleSubmit = async (e) => {
    console.log(staff);
    
    e.preventDefault();

    const form = e.currentTarget;
    // if (
    //   !form.checkValidity() ||
    //   !isValidName(staff.firstName) ||
    //   !isValidName(staff.lastName) ||
    //   !isValidPhone(staff.contact) ||
    //   !isValidEmail(staff.email) 
    // ) {
    //   e.stopPropagation();
    //   setValidated(true);
    //   return;
    // }

    const formData = new FormData();
    for (const key in staff) {
      formData.append(key, staff[key]);
    }
    if (staffImage) {
      formData.append('staffImage', staffImage);
    }

    try {
      const res = await axios.put(`http://localhost:8000/api/admin/edit/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(res);
      
      alert('Staff updated successfully!');
      navigate('/allstaff');
    } catch (error) {
      console.error('Update failed:', error);
      alert('Update failed');
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <>
      <AdminNav />
      <div style={{ display: 'flex' }}>
        <AdminSidebar />
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
          <Card style={{ maxWidth: '600px', width: '100%' }} className="p-4 shadow">
            <h3 className="text-center text-warning fw-bold mb-4">Edit Staff</h3>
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
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  required
                  type="email"
                  name="email"
                  value={staff.email}
                  onChange={handleChange}
                  isInvalid={validated && !isValidEmail(staff.email)}
                  disabled
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Contact</Form.Label>
                <Form.Control
                  required
                  name="contact"
                  value={staff.contact}
                  onChange={handleChange}
                  isInvalid={validated && !isValidPhone(staff.contact)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Qualification</Form.Label>
                <Form.Control
                  required
                  name="qualification"
                  value={staff.qualification}
                  onChange={handleChange}
                />
              </Form.Group>

              {/* <Form.Group className="mb-3">
                <Form.Label>Post</Form.Label>
                <Form.Control
                  required
                  name="post"
                  value={staff.post}
                  onChange={handleChange}
                />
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
                <Form.Label>Update Profile Picture</Form.Label>
                <Form.Control
                  type="file"
                  name="staffImage"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {existingImage && !staffImage && (
                  <div className="mt-2">
                    <img
                      src={`http://localhost:8000/${existingImage}`}
                      alt="Current DP"
                      height={100}
                    />
                  </div>
                )}
              </Form.Group>

              <Button type="submit" variant="warning" className="w-100 fw-bold">
                Update
              </Button>
            </Form>
          </Card>
        </Container>
      </div>
    </>
  );
};

export default EditStaff;