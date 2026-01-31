import React, { useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import axiosInstance from '../../../axiosInstance';

function Clientcomplaints() {
    const [formData, setFormData] = useState({
      complaint: '',
    });
      const [image, setImage] = useState(null);
    
      const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };
  console.log(formData.complaint, image);
  const handleSubmit=async()=>{
    const form=new FormData()
    form.append("clientId",clientId)
    form.append("complaint",formData.complaint)
    if(image)  form.append("image",image)
    try{
      const res=await axiosInstance.post("/complaint",form,{headers:{"Content-Type":"multipart/form-data"},});
      alert("complaint sent successfully")
      console.log(res);
      
    }
    catch(e){
      console.log(e);
      
    }
    
  }

  
  
  return (
    <div>
      
      <Form encType="multipart/form-data" onSubmit={handleSubmit}>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="complaint">
                    <Form.Label>Complaint here</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      onChange={handleChange}
                    />
                    <Form.Control.Feedback type="invalid">Complaint required.</Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col md={6}>
                <Form.Group controlId="image" className="mb-3">
                                <Form.Label>Complaint Image</Form.Label>
                                <Form.Control
                                  required
                                  type="file"
                                  onChange={handleImageChange}
                                  accept="image/*"
                                />
                                <Form.Control.Feedback type="invalid">Image is required.</Form.Control.Feedback>
                              </Form.Group>
                
                </Col>
                </Row>
                <Button variant="warning" type="submit" className="w-100 fw-bold">
                Create Complaint
              </Button>
                </Form>
    </div>
  )
}

export default Clientcomplaints