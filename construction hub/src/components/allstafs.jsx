import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Row, Col, Container, Button } from 'react-bootstrap';
// import AdminNav from './AdminNav';
// import AdminSidebar from './AdminSidebar';
// import axiosInstance from '../../axiosInstance';
import { Link } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import AdminNav from './navbar';
import AdminSidebar from './sidebar';

const AllStaff = () => {
  const [staffList, setStaffList] = useState([]);

  useEffect(() => {
    fetchStaff();
  }, []);

  // const fetchStaff = async () => {
  //   try {
  //     const response = await axiosInstance.get('/staff/all');
  //     setStaffList(response.data);
  //   } catch (error) {
  //     console.error('Failed to fetch staff:', error);
  //   }
  // };
    const fetchStaff = async ()=>{
      try{
        const res = await axios.get('http://localhost:8000/api/admin/allstaffs');
        // console.log(res);
        setStaffList(res.data.staffs)
        
      }

      catch(err) {
        console.error('Error fetching staffs:', err);

      }
    }
    console.log(staffList);
    
  const handleStatusChange = async (staffId, newStatus) => {
    const confirmUpdate = window.confirm('Are you sure you want to change the status?');
    if (!confirmUpdate) return;
  
    try {
      await axiosInstance.put('/staff/status', {
        staffId,
        status: newStatus
      });
  
      // Optional: update UI locally without full reload
      setStaffList(prevList =>
        prevList.map(staff =>
          staff._id === staffId ? { ...staff, status: newStatus } : staff
        )
      );
  
    } catch (error) {
      console.error('Failed to update staff status:', error);
    }
  };
  

  return (
    <>
      <AdminNav />
      <div style={{ display: 'flex' }}>
        <AdminSidebar />
        <Container style={{ marginTop: '80px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mb-4">
            <h3 className="text-warning fw-bold text-center mb-4">All Staff Members</h3>
            <Link to={'/staffreg'}>
              <Button variant="warning" className="fw-bold shadow-sm px-4 py-2">
                + Add Staff
              </Button>
            </Link>
          </div>

          <Row>
            {staffList.map((staff, index) => (
              <Col key={index} md={4} className="mb-4">
                <Card className="shadow-sm h-100">
                  {staff.dp && (
                    <Card.Img
                      variant="top"
                      src={`http://localhost:8000/uploads/staff/${staff.dp}`}
                      alt="Staff DP"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  )}
                  <Card.Body>
                    <Card.Title>{staff.firstName} {staff.lastName}</Card.Title>
                    <Card.Text>
                      <strong>Email:</strong> {staff.email} <br />
                      <strong>Contact:</strong> {staff.contact} <br />
                      <strong>Qualification:</strong> {staff.qualification} <br />
                      <strong>Post:</strong> {staff.post}
                    </Card.Text>
                    <div className="d-flex justify-content-between mt-3">
                      <Link to={`/editstaff/${staff._id}`}>
                        <Button variant="outline-primary" size="sm">Edit</Button>
                      </Link>
                      <Form.Select
                          size="sm"
                          value={staff.status}
                          onChange={(e) => handleStatusChange(staff._id, e.target.value)}
                          style={{ width: '120px' }}
                        >
                          <option value="Working">Working</option>
                          <option value="Non Working">Non Working</option>
                      </Form.Select>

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

export default AllStaff;