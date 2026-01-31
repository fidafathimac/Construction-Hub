import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import {  useNavigate, useParams } from 'react-router-dom';
import AdminNav from './navbar';
import AdminSidebar from './sidebar';
import { Form,Card, Container,Button } from 'react-bootstrap';


function Editclient() {
   
  const { id } = useParams();
  const navigate = useNavigate();

  const [client, setclient] = useState({
    firstname: '',
    lastname: '',
    place:'',
    // email: '',
    contact: '',
    // password:'',
    // qualification: '',
    // post: '',
   
  });

  const [clientImage, setclientImage] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/admin/editclient/${id}`);
        console.log(res);
        
        const data = res.data.editclient;
        setclient({
          firstname: data.firstname,
          lastname: data.lastname,
          place: data.place,
          email: data.email,
          contact: data.contactnumber,
        //   qualification: data.qualification,
        //   post: data.post,
        //   password: '', // optional: keep empty or fetch if safe
        });
         setExistingImage(data.profilephoto); // adjust field based on your API
        setLoading(false);
      } catch (err) {
        console.error(err);
        // alert('Failed to fetch client data');
        // navigate('/allclientS');
      }
    };

    fetchClient();
  }, [id, navigate]);

  const handleChange = (e) => {
    setclient({ ...client, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setclientImage(e.target.files[0]);
  };
  const isValidName = (name) => /^[A-Za-z ]+$/.test(name.trim());
  const isValidPhone = (phone) => /^\d{10}$/.test(phone);
  const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
  

  const handleSubmit = async (e) => {
    console.log(client);
    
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
    for (const key in client) {
      formData.append(key, client[key]);
    }
    if (clientImage) {
      formData.append('clientImage', clientImage);
    }

    try {
      const res = await axios.put(`http://localhost:8000/api/admin/editselectedclient/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log(res);
      
      alert('client updated successfully!');
      navigate('/allclients');
    } catch (error) {
      console.error('Update failed:', error);
      alert('Update failed');
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

         return (
    <>
     <AdminNav/>
      <div style={{ display: 'flex' }}>
        <AdminSidebar/>
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
          <Card style={{ maxWidth: '600px', width: '100%' }} className="p-4 shadow">
            <h3 className="text-center text-warning fw-bold mb-4">Edit Client</h3>
            <Form noValidate validated={validated} onSubmit={handleSubmit} encType="multipart/form-data">
              <Form.Group className="mb-3">
                <Form.Label>First name</Form.Label>
                <Form.Control
                  required
                  name="firstname"
                  value={client.firstname}
                  onChange={handleChange}
                  isInvalid={validated && !isValidName(client.firstname)}
                />
              </Form.Group>
               <Form.Group className="mb-3">
                <Form.Label>Last name</Form.Label>
                <Form.Control
                  required
                  name="lastName"
                  value={client.lastname}
                  onChange={handleChange}
                  isInvalid={validated && !isValidName(client.lastname)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>place</Form.Label>
                <Form.Control
                  required
                  type="place"
                  name="place"
                  value={client.place}
                  onChange={handleChange}
                  isinvalid={validated && !isValidName(client.place)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>email</Form.Label>
                <Form.Control
                  required
                  type="email"
                  name="email"
                  value={client.email}
                  onChange={handleChange}
                  isInvalid={validated && !isValidemail(client.email)}
                  disabled
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>contact</Form.Label>
                <Form.Control
                  required
                  name="contact"
                  value={client.contact}
                  onChange={handleChange}
                  isInvalid={validated && !isValidPhone(client.contact)}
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

              {/* <Form.Group className="mb-3">
                <Form.Label>password</Form.Label>
                <Form.Control
                  required
                  name="password"
                  value={client.password}
                  onChange={handleChange}
                  isInvalid={validated && !client.password}/>
                
                  
              
                
              </Form.Group> */}
              <Form.Group className="mb-3">
                <Form.Label>Update Profile Picture</Form.Label>
                <Form.Control
                  type="file"
                  name="clientImage"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {existingImage && !clientImage && (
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

export default Editclient;
              
        