// import React from "react";
// import { Link, Outlet, useLocation } from "react-router-dom";

// const AdminDashboard = () => {
//   const location = useLocation();

//   const isDefaultPage = location.pathname === "/admin";

//   return (
//     <div style={styles.container}>

//       <aside style={styles.sidebar}>
//         <h2 style={styles.logo}>Admin Panel</h2>

//         <ul style={styles.menu}>
//           <li><Link style={styles.link} to="/admin">Dashboard Home</Link></li>
//           <li><Link style={styles.link} to="/Viewstaff">View Staff</Link></li>
//           <li><Link style={styles.link} to="/Viewclient">View Client</Link></li>
//           <li><Link style={styles.link} to="/Viewproject">View project</Link></li>
//         </ul>
//       </aside>

//       <main style={styles.content}>

//         {isDefaultPage && (
//           <div>
//             <h1>Welcome to the Admin Dashboard</h1>
//             <p>Choose an option from the sidebar.</p>

//             <div style={styles.cards}>
//               <div style={styles.card}><h3>Total Users</h3><p>120</p></div>
//               <div style={styles.card}><h3>Total Staff</h3><p>40</p></div>
//               <div style={styles.card}><h3>Total Admins</h3><p>3</p></div>
//             </div>
//           </div>
//         )}

//         {!isDefaultPage && <Outlet />}

//       </main>

//     </div>
//   );
// };

// const styles = {
//   container: { display: "flex", height: "100vh", fontFamily: "Arial" },
//   sidebar: { width: "250px", background: "#1e293b", color: "white", padding: "20px" },
//   logo: { marginBottom: "25px", fontSize: "20px" },
//   menu: { listStyle: "none", padding: 0 },
//   link: {
//     textDecoration: "none",
//     color: "#cbd5e1",
//     fontSize: "18px",
//     display: "block",
//     margin: "10px 0"
//   },
//   content: { flex: 1, padding: "20px", background: "#f1f5f9", overflowY: "auto" },
//   cards: { display: "flex", gap: "20px", marginTop: "20px" },
//   card: {
//     background: "white",
//     padding: "20px",
//     borderRadius: "10px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//     flex: 1,
//   }
// };

// export default AdminDashboard;

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Legend, ResponsiveContainer
} from 'recharts';
import AdminNav from './navbar';
import AdminSidebar from './sidebar';
import axiosInstance from '../../axiosInstance';
import { Link } from 'react-router-dom';
// import AdminNav from './AdminNav';
// import AdminSidebar from './AdminSidebar';
// import axiosInstance from '../../axiosInstance';

const COLORS = ['#FFBB28', '#00C49F', '#8884d8'];

const Dashboard = () => {
  const [counts, setCounts] = useState({
    clients: 0,
    staff: 0,
    projects: 0,
    pendingProjects: 0,
    inProgressProjects: 0,
    completedProjects: 0,
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await axiosInstance.get('/admin/allstats');
        setCounts(response.data);
      } catch (error) {
        console.error("Error fetching dashboard counts:", error);
      }
    };

    fetchCounts();
  }, []);

  const generalChartData = [
    { name: 'Clients', value: counts.clients },
    { name: 'Staff', value: counts.staff },
    { name: 'Projects', value: counts.projects },
  ];

  const projectStatusData = [
    { name: 'Pending', value: counts.pendingProjects },
    { name: 'In Progress', value: counts.inProgressProjects },
    { name: 'Completed', value: counts.completedProjects },
  ];

  return (
    <>
       <AdminNav /> 
      <div style={{ display: 'flex' }}>
         <AdminSidebar /> 

        <Container fluid style={{ marginTop: '80px' }}>
          <h3 className="text-center text-warning fw-bold mb-4">Admin Dashboard</h3>

          {/* Count Cards */}
          <Row className="mb-4">
            <Col md={4}>
            <Link to={"/allclients"} style={{ textDecoration: 'none',color: 'inherit'}}>
              <Card className="text-center shadow-sm mb-4">
                <Card.Body>
                  <Card.Title>Clients</Card.Title>
                  <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                    {counts.clients}
                  </Card.Text>
                </Card.Body>
              </Card>
              </Link>
            </Col>

            <Col md={4}>
            <Link to={"/allstaff"} style={{ textDecoration: 'none', color: 'inherit' }}>
              <Card className="text-center shadow-sm mb-4">
                <Card.Body>
                  <Card.Title>Staff</Card.Title>
                  <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                    {counts.staff}
                  </Card.Text>
                </Card.Body>
              </Card>
              </Link>
            </Col>

            <Col md={4}>
            <Link to={"/adminviewproject"} style={{ textDecoration: 'none',color: 'inherit'}}>
              <Card className="text-center shadow-sm mb-4">
                <Card.Body>
                  <Card.Title>Projects</Card.Title>
                  <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                    {counts.projects}
                  </Card.Text>
                </Card.Body>
              </Card>
              </Link>
            </Col>
          </Row>

          {/* General Distribution Charts */}
          <Row className="mb-4">
            <Col md={6}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title className="text-center">Distribution Pie Chart</Card.Title>

                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        dataKey="value"
                        isAnimationActive
                        data={generalChartData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {generalChartData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title className="text-center">Overview Bar Chart</Card.Title>

                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={generalChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>

                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Project Status Charts */}
          <Row className="mb-4">
            <Col md={6}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title className="text-center">Project Status Pie Chart</Card.Title>

                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={projectStatusData}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {projectStatusData.map((entry, index) => (
                          <Cell
                            key={`status-cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title className="text-center">Project Status Bar Chart</Card.Title>

                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={projectStatusData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>

                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>
      </div>
    </>
  );
};

export default Dashboard;

