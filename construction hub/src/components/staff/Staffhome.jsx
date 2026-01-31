
import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Card, Row, Col, Spinner, Badge } from 'react-bootstrap';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import axiosInstance from '../../../axiosInstance';

const COLORS = ['#0d6efd', '#ffc107', '#28a745']; // Blue, Yellow, Green

const StaffHome = () => {
  const staffLogId = localStorage.getItem('stafftLogId');

  const [staffData, setStaffData] = useState(null);
  const [dashboardCounts, setDashboardCounts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStaffData = async () => {
      try {
        const response = await axiosInstance.get(`/staff/staffhome/${staffLogId}`);
        console.log("1st",response);
        
        localStorage.setItem('staffobjId', response.data._id);
        setStaffData(response.data);

        const countResponse = await axiosInstance.get(`/staff/count/${response.data._id}`);
        console.log("2nd", countResponse);
        
        console.log('Dashboard Counts:', countResponse.data);

        setDashboardCounts(countResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (staffLogId) {
      fetchStaffData();
    }
  }, [staffLogId]);

  const taskChartData = [
    { name: 'In Progress', value: dashboardCounts?.inProgressTasks ?? 0 },
    { name: 'Pending', value: dashboardCounts?.pendingTasks ?? 0 },
    { name: 'Completed', value: dashboardCounts?.completedTasks ?? 0 },
  ];

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center mt-5">
          <Spinner animation="border" variant="primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h4 className="mb-4"> Mr. {staffData?.firstName} {staffData?.lastName || ''} </h4>

      <Row className="g-4 mb-4">
        <Col md={4}>
          <Card className="text-center shadow border-0">
            <Card.Body>
              <Card.Title>Total Projects</Card.Title>
              <h2 className="text-primary">{dashboardCounts?.totalProjects ?? 'N/A'}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center shadow border-0">
            <Card.Body>
              <Card.Title>Ongoing Tasks</Card.Title>
              <h2 className="text-warning">{dashboardCounts?.inProgressTasks ?? 'N/A'}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center shadow border-0">
            <Card.Body>
              <Card.Title>Total Tasks</Card.Title>
              <h2 className="text-success">{dashboardCounts?.totalTasks ?? 0}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={6}>
          <Card className="shadow border-0">
            <Card.Body>
              <Card.Title className="mb-4">Task Status Overview</Card.Title>
              <PieChart width={300} height={250}>
                <Pie
                  data={taskChartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {taskChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow border-0">
            <Card.Body>
              <Card.Title className="mb-4">Quick Status Summary</Card.Title>
              <div className="d-flex flex-column gap-3">
                <h5>
                  <Badge bg="primary" className="px-3 py-2">In Progress: {dashboardCounts?.inProgressTasks ?? 0}</Badge>
                </h5>
                <h5>
                  <Badge bg="warning" text="dark" className="px-3 py-2">Pending: {dashboardCounts?.pendingTasks ?? 0}</Badge>
                </h5>
                <h5>
                  <Badge bg="success" className="px-3 py-2">Completed: {dashboardCounts?.completedTasks ?? 0}</Badge>
                </h5>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
};

export default StaffHome;
