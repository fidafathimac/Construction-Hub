import React, { useEffect, useState } from 'react';
import {
  Container,
  Card,
  Table,
  Button,
  Form,
  Row,
  Col,
  Modal,
  ListGroup
} from 'react-bootstrap';
import { useParams } from 'react-router-dom';

import { FaChartBar, FaClock, FaEye, FaUsers, FaFileDownload } from 'react-icons/fa';
import axiosInstance from '../../axiosInstance';
import AdminNav from './navbar';
import AdminSidebar from './sidebar';

const AdminViewTasks = () => {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [staff, setStaff] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showDesignModal, setShowDesignModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [showMinutesModal, setShowMinutesModal] = useState(false); // Modal for Minutes
  const [formData, setFormData] = useState({
    title: '',
    assignedTo: '',
    dueDate: '',
  });
// console.log(projectId);

  const fetchTasks = async () => {
    const res = await axiosInstance.get(`/task/${projectId}`);
    setTasks(res.data);
  };

  const fetchStaff = async () => {
    const res = await axiosInstance.get('/staff/all');
    setStaff(res.data);
  };

  useEffect(() => {
    fetchTasks();
    fetchStaff();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/task', {
        ...formData,
        project: projectId
      });
      fetchTasks();
      setFormData({
        title: '',
        assignedTo: '',
        dueDate: '',
      });
      setShowModal(false);
    } catch (err) {
      console.error('Failed to create task', err);
    }
  };

  const handleMarkComplete = async (taskId) => {
    try {
      await axiosInstance.patch(`/task/${taskId}`, { status: 'completed' });
      fetchTasks();
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };
  const fetchTimeSchedule = async () => {
    try {
      const res = await axiosInstance.get(`/task/time-schedule/${projectId}`);
      setTimeSchedule(res.data.shedule);
    } catch (error) {
      console.error('Error fetching time schedule:', error);
    }
  };
  

  // Function to handle Minutes file download
  const handleDownloadMinutes = (file) => {
    const fileUrl = `http://localhost:8000/uploads/minutes/${file}`;
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = file;
    link.click();
  };

  return (
    <>
      {/* <AdminNa /> */}
      <AdminNav/>
      <div style={{ display: 'flex' }}>
        {/* <AdminSidebar /> */}
        <AdminSidebar/>
        <Container className="my-4">
          <Card className="p-4 shadow-sm">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="text-warning">Project Tasks</h4>
              <Button variant="success" onClick={() => setShowModal(true)}>Add Task</Button>
            </div>

            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Assigned To</th>
                  <th>Status</th>
                  <th>Due</th>
                  <th>Work</th>
                  {/* <th>More</th> */}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task._id}>
                    <td>{task.title}</td>
                    <td>{task.assignedTo?.firstName} {task.assignedTo?.lastName}</td>
                    <td>{task.status}</td>
                    <td>{task.dueDate?.substring(0, 10)}</td>
                    
                    <td>
                      <Button
                        size="sm"
                        variant="info"
                        onClick={() => {
                          setSelectedTask(task);
                          setShowDesignModal(true);
                        }}
                      >
                       <FaEye/>  
                      </Button>
                    </td>
                    {/* <td> */}
                      {/* <Button size="sm" variant="primary"onClick={() => { setSelectedTask(task); setShowMinutesModal(true);}} >
                       <FaChartBar/> Reports
                      </Button>{' '}
                      <Button size="sm" variant="secondary" onClick={() => { setSelectedTask(task); setShowTeamModal(true); }}>
                       <FaUsers/> Team
                      </Button>{' '} */}
                      {/* <Button size="sm" variant="dark" onClick={() => { setSelectedTask(task); setShowVisitModal(true); }}>
                        <FaClock/> Visits
                      </Button> */}
                      {/* <Button size="sm" variant="warning" onClick={() => { setSelectedTask(task); setShowReportsModal(true); }}>
                        <FaFileDownload/> Minutes
                      </Button> */}
                    {/* </td> */}
                    <td>
                      {task.status !== 'completed' ? (
                        <Button
                          size="sm"
                          variant="success"
                          onClick={() => handleMarkComplete(task._id)}
                        >
                          Mark Complete
                        </Button>
                      ) : (
                        <span className="text-success fw-bold">✔ Done</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          {/* Add Task Modal */}
          <Modal show={showModal} onHide={() => setShowModal(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Add Task</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form onSubmit={handleAddTask}>
                <Form.Group controlId="title" className="mb-2">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </Form.Group>

                {/* <Form.Group controlId="description" className="mb-2">
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </Form.Group> */}

                <Form.Group controlId="assignedTo" className="mb-2">
                  <Form.Label>Assign to Staff</Form.Label>
                  <Form.Select
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    required
                  >
                    <option value="">Select</option>
                    {staff.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.firstName} {s.lastName}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Row className="mb-2">
                  <Col>
                    <Form.Group controlId="dueDate">
                      <Form.Label>Due Date</Form.Label>
                      <Form.Control
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Button variant="primary" type="submit" className="w-100">
                  Create Task
                </Button>
              </Form>
            </Modal.Body>
          </Modal>

          {/* Design Updates Modal */}
          <Modal show={showDesignModal} onHide={() => setShowDesignModal(false)} size="lg">
            <Modal.Header closeButton>
              <Modal.Title>Design Updates</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedTask?.designUpdates?.length ? (
                selectedTask.designUpdates
                  .slice()
                  .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
                  .map((update, index) => (
                    <Card className="mb-3" key={update._id}>
                      <Card.Body>
                        <h6>Update #{index + 1}</h6>
                        <p><strong>Description:</strong> {update.description || 'N/A'}</p>
                        <p><strong>Feedback:</strong> {update.feedback || 'No feedback'}</p>
                        <p><strong>Uploaded At:</strong> {new Date(update.uploadedAt).toLocaleString()}</p>

                        {update.exteriorDesign && (
                          <div className="mb-2">
                            <strong>Exterior Design:</strong><br />
                            <img
                              src={`http://localhost:8000/uploads/${update.exteriorDesign}`}
                              alt="Exterior Design"
                              style={{ maxWidth: '100%', maxHeight: '300px' }}
                            />
                          </div>
                        )}

                        {update.interiorDesign && (
                          <div>
                            <strong>Interior Design:</strong><br />
                            <img
                              src={`http://localhost:8000/uploads/${update.interiorDesign}`}
                              alt="Interior Design"
                              style={{ maxWidth: '100%', maxHeight: '300px' }}
                            />
                          </div>
                        )}
                      </Card.Body>
                    </Card>
                  ))
              ) : (
                <p>No design updates found for this task.</p>
              )}
            </Modal.Body>
          </Modal>

          {/* Monthly Reports Modal */}
          <Modal show={showReportsModal} onHide={() => setShowReportsModal(false)} size="lg">
             <Modal.Header closeButton>
                <Modal.Title>Monthly Reports</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                {selectedTask?.minutes?.length > 0 ? (
                  <ListGroup>
                    {selectedTask.minutes.map((report, idx) => {
                      const fileUrl = `http://localhost:8000/uploads/minutes/${report.filename}`; // adjust path
                      const isPDF = report.file?.toLowerCase().endsWith('.pdf');
                      const isImage = /\.(jpe?g|png|gif)$/i.test(report.file);
            
                      return (
                        <ListGroup.Item key={idx}>
                          <p><strong>Uploaded:</strong> {new Date(report.uploadedAt).toLocaleDateString()}</p>
            
                          {isImage && (
                            <img
                              src={fileUrl}
                              alt="Monthly Report"
                              style={{ maxWidth: '100%', maxHeight: '400px' }}
                            />
                          )}
            
                          {isPDF && (
                            <iframe
                              src={fileUrl}
                              title={`report-${idx}`}
                              width="100%"
                              height="500px"
                              style={{ border: '1px solid #ccc', borderRadius: '6px' }}
                            />
                          )}
            
                          {!isPDF && !isImage && (
                            <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                              View Report
                            </a>
                          )}
                        </ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                ) : (
                  <p>No monthly reports uploaded.</p>
                )}
              </Modal.Body>
          </Modal>

          {/* Team Members Modal */}
          <Modal show={showTeamModal} onHide={() => setShowTeamModal(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Team Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedTask?.TeamMembers?.length > 0 ? (
                <ul className="list-group">
                  {selectedTask.TeamMembers.map((member, idx) => (
                    <li className="list-group-item" key={idx}>
                      <strong>{member.designation}</strong> — {member.name} ({member.contact})
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No team members assigned to this task.</p>
              )}
            </Modal.Body>
          </Modal>

          {/* Visit Schedule Modal */}
          <Modal show={showVisitModal} onHide={() => setShowVisitModal(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Site Visit Schedule</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedTask?.visitSchedule?.length > 0 ? (
                <ul className="list-group">
                  {selectedTask.visitSchedule.map((visit, idx) => (
                    <li className="list-group-item" key={idx}>
                      Visit Date: {new Date(visit.date).toLocaleDateString()}<br />
                      {/* Updated At: {new Date(visit.updatedAt).toLocaleDateString()} */}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No site visits scheduled.</p>
              )}
            </Modal.Body>
          </Modal>
      {/* Minutes Modal */}
      <Modal show={showMinutesModal} onHide={() => setShowMinutesModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Meeting Minutes</Modal.Title>
        </Modal.Header>
        <Modal.Body>
                {selectedTask?.monthlyReports?.length > 0 ? (
                  <ListGroup>
                    {selectedTask.monthlyReports.map((report, idx) => {
                      const fileUrl = `http://localhost:8000/uploads/monthlyReports/${report.filename}`; // adjust path
                      const isPDF = report.file?.toLowerCase().endsWith('.pdf');
                      const isImage = /\.(jpe?g|png|gif)$/i.test(report.file);
            
                      return (
                        <ListGroup.Item key={idx}>
                          <p><strong>Uploaded:</strong> {new Date(report.uploadedAt).toLocaleDateString()}</p>
            
                          {isImage && (
                            <img
                              src={fileUrl}
                              alt="Monthly Report"
                              style={{ maxWidth: '100%', maxHeight: '400px' }}
                            />
                          )}
            
                          {isPDF && (
                            <iframe
                              src={fileUrl}
                              title={`report-${idx}`}
                              width="100%"
                              height="500px"
                              style={{ border: '1px solid #ccc', borderRadius: '6px' }}
                            />
                          )}
            
                          {!isPDF && !isImage && (
                            <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                              View Report
                            </a>
                          )}
                        </ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                ) : (
                  <p>No monthly reports uploaded.</p>
                )}
              </Modal.Body>
      </Modal>
  

        </Container>
      </div>
    </>
  );
};

export default AdminViewTasks;