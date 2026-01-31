import React from 'react'
import { useState } from 'react';
import { Project } from '../../../../backend/models/projectmodel';
import { useEffect } from 'react';
// import {ClientNav} from '/ClientNav';
import { Card, Col, Container, Row } from 'react-bootstrap';
import Clientsidebar from './clientsidebar';

function Clienthome() {
      const [counts, setCounts] = useState({
        project: 0,
        profile: 0,
        home: 0,
        // pendingProjects: 0,
        // inProgressProjects: 0,
        // completedProjects: 0,
      });
      useEffect(() => {
          const fetchCounts = async () => {
            try {
              // const response = await axiosInstance.get('/auth');
              // setCounts(response.data);
            } catch (error) {
              // console.error("Error fetching dashboard counts:", error);
            }
          };
          fetchCounts();
  }, []);


  return (
    <>
    
    <div style={{display:"flex"}}>
      <Clientsidebar></Clientsidebar>
    
        <Container fluid style={{marginTop:"50px"}}>
            <h3 className="text-warning fw-bold text-center mb-4">Client Dashboard</h3>
             <h5 className="text-center mb-4">
            {/* Welcome, <span className="fw-bold">{client.name}</span> */}
          </h5>

          {/* COUNT CARDS */}
          <Row className="gy-4">

            <Col md={3}>
              <Card className="shadow text-center">
                <Card.Body>
                  <h5>Total Projects</h5>
                  {/* <h2 className="fw-bold">{counts.totalProjects}</h2> */}
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow text-center">
                <Card.Body>
                  <h5>Ongoing</h5>
                  {/* <h2 className="fw-bold">{counts.ongoing}</h2> */}
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow text-center">
                <Card.Body>
                  <h5>Completed</h5>
                  {/* <h2 className="fw-bold">{counts.completed}</h2> */}
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow text-center">
                <Card.Body>
                  <h5>Pending</h5>
                  {/* <h2 className="fw-bold">{counts.pending}</h2> */}
                </Card.Body>
              </Card>
            </Col>

          </Row>

        </Container>
      </div>
    </>
  );
};

export default Clienthome
        