import React, { useEffect, useState } from 'react';
import { Table, Spinner, Container, Badge, Button, Modal, Form } from 'react-bootstrap';
import DashboardLayout from './DashboardLayout';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { FaPencilAlt, FaEye, FaClock, FaChartBar, FaUsers, FaRegFile, FaFileAlt } from 'react-icons/fa'; // You can change icons if needed
import axiosInstance from '../../../axiosInstance';


export default function StaffTasks() {
  const staffId = localStorage.getItem('staffobjId');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [updatesModalShow, setUpdatesModalShow] = useState(false);
  const [taskUpdates, setTaskUpdates] = useState([]);
  const [description, setDescription] = useState('');
  const [exteriorImage, setExteriorImage] = useState(null);
  const [interiorImage, setInteriorImage] = useState(null);
  
  // Additional state for the new modals
  const [visitTimeModalShow, setVisitTimeModalShow] = useState(false);
  const [monthlyReportModalShow, setMonthlyReportModalShow] = useState(false);
  const [visitTime, setVisitTime] = useState('');
  const [monthlyReport, setMonthlyReport] = useState('');
  const [showMinutesModal, setShowMinutesModal] = useState(false);
  const [minutesText, setMinutesText] = useState('');
  
  const [showManpowerModal, setShowManpowerModal] = useState(false);
const [manpowerForm, setManpowerForm] = useState({
  designation: '',
  name: '',
  contact: ''
});


  const fetchStaffTasks = async () => {
    try {
      const response = await axiosInstance.get(`/task/tasks/${staffId}`);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching staff tasks:', error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    if (staffId) {
      fetchStaffTasks();
    }
  }, [staffId]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <Badge bg="warning">Pending</Badge>;
      case 'completed': return <Badge bg="success">Completed</Badge>;
      case 'in progress': return <Badge bg="info">In Progress</Badge>;
      default: return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const openModal = (task) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('description', description);
    // if (exteriorImage) formData.append('exteriorImage', exteriorImage);
    if (interiorImage) formData.append('interiorImage', interiorImage);

    try {
      const res = await axiosInstance.post(`/task/add-designs/${selectedTask._id}`, formData);
      alert('Design uploaded successfully!');
      setShowModal(false);
      setDescription('');
      setExteriorImage(null);
      setInteriorImage(null);
      fetchStaffTasks();
    } catch (err) {
      console.error('Upload failed:', err);
    }
  };

  const fetchTaskUpdates = async (taskId) => {
    try {
      const response = await axiosInstance.get(`/task/updates/${taskId}`);
      setTaskUpdates(response.data.updates || []);
      setUpdatesModalShow(true);
    } catch (err) {
      console.error('Error fetching task updates:', err);
    }
  };

 
  const handleAddVisitTime = async () => {
    try {
      await axiosInstance.post(`/task/visit/${selectedTask._id}`, {
        date: visitTime,
      });
      alert('Visit time added successfully!');
      setVisitTimeModalShow(false); // Close modal
      setVisitTime('');             // Reset input
      fetchStaffTasks();           // Refresh tasks
    } catch (err) {
      console.error('Error adding visit time:', err);
      alert('Failed to add visit time');
    }
  };
  
  

  const handleAddMonthlyReport = async () => {
    if (!monthlyReport) {
      alert('Please select a file to upload.');
      return;
    }
  
    const formData = new FormData();
    formData.append('monthlyReport', monthlyReport); // File object
  
    try {
      await axiosInstance.post(`/task/add-monthly-report/${selectedTask._id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
  
      alert('Monthly report added successfully!');
      setMonthlyReportModalShow(false);
      setMonthlyReport(null); // Reset file input
      fetchStaffTasks(); // Refresh the task list
    } catch (err) {
      console.error('Error adding monthly report:', err);
      alert('Error uploading monthly report');
    }
  };
  const openManpowerModal = () => {
    setShowManpowerModal(true);
    setManpowerForm({ designation: '', name: '' }); // Reset form
  };
  
  const handleManpowerChange = (e) => {
    const { name, value } = e.target;
    setManpowerForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleAddManpower = async () => {
    try {
      if (!selectedTask) return;
  
      const res = await axiosInstance.post(
        `/task/add-manpower/${selectedTask._id}`,
        manpowerForm
      );
      console.log("Response:", res.data);
  
      setShowManpowerModal(false);
      setManpowerForm({ designation: '', name: '', contact: '' }); // Reset form
    } catch (err) {
      console.error("Failed to add manpower:", err);
    }
  };
  
  
  

  return (
    <DashboardLayout>
      <Container className="mt-4">
        <h3>My Tasks</h3>
        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Task Title</th>
                <th>Project</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length > 0 ? tasks.map((task, idx) => (
                <tr key={task._id}>
                  <td>{idx + 1}</td>
                  <td>{task.title}</td>
                  <td>{task.project?.projectName ?? 'N/A'}</td>
                  <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                  <td>{getStatusBadge(task.status)}</td>
                  <td>
                  <OverlayTrigger placement="top" overlay={<Tooltip>Add Design</Tooltip>}>
  <Button variant="info" size="sm" className="me-1" onClick={() => openModal(task)}>
    <FaPencilAlt />
  </Button>
</OverlayTrigger>
<OverlayTrigger placement="top" overlay={<Tooltip>Send Minutes</Tooltip>}>
  <Button
    variant="dark"
    size="sm"
    className="me-1"
    onClick={() => {
      setSelectedTask(task);
      setShowMinutesModal(true);
    }}
  >
    <FaFileAlt /> {/* You can use a more appropriate icon like FaFileAlt or FaRegFile */}
  </Button>
</OverlayTrigger>

<OverlayTrigger placement="top" overlay={<Tooltip>View Updates</Tooltip>}>
  <Button variant="secondary" size="sm" className="me-1" onClick={() => fetchTaskUpdates(task._id)}>
    <FaEye />
  </Button>
</OverlayTrigger>

<OverlayTrigger placement="top" overlay={<Tooltip>Add Visit Time</Tooltip>}>
  <Button variant="primary" size="sm" className="me-1" onClick={() => { setSelectedTask(task); setVisitTimeModalShow(true); }}>
    <FaClock />
  </Button>
</OverlayTrigger>

<OverlayTrigger placement="top" overlay={<Tooltip>Add Monthly Report</Tooltip>}>
  <Button variant="success" size="sm" className="me-1" onClick={() => { setSelectedTask(task); setMonthlyReportModalShow(true); }}>
    <FaChartBar />
  </Button>
</OverlayTrigger>

<OverlayTrigger placement="top" overlay={<Tooltip>Add Manpower</Tooltip>}>
  <Button variant="warning" size="sm" className="me-1" onClick={() => {
    setSelectedTask(task);
    setShowManpowerModal(true);
  }}>
    <FaUsers />
  </Button>
</OverlayTrigger>

                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" className="text-center">No tasks assigned</td>
                </tr>
              )}
            </tbody>
          </Table>
        )}

        {/* Upload Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Upload Design</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>

              {/* <Form.Group className="mb-3">
                <Form.Label>Exterior Image</Form.Label>
                <Form.Control type="file" onChange={(e) => setExteriorImage(e.target.files[0])} />
              </Form.Group> */}
              <Form.Group className="mb-3">
                <Form.Label>Design/Report</Form.Label>
                <Form.Control type="file" onChange={(e) => setInteriorImage(e.target.files[0])} />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleUpload}>Upload</Button>
          </Modal.Footer>
        </Modal>

        {/* Visit Time Modal */}
        <Modal show={visitTimeModalShow} onHide={() => setVisitTimeModalShow(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Add Visit Time</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Visit Time</Form.Label>
                <Form.Control
                  type="date"
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setVisitTimeModalShow(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleAddVisitTime}>Add Visit Time</Button>
          </Modal.Footer>
        </Modal>

        {/* Monthly Report Modal */}
        <Modal show={monthlyReportModalShow} onHide={() => setMonthlyReportModalShow(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Add Monthly Report</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
            <Form.Group className="mb-3">
            <Form.Label>Monthly Report</Form.Label>
            <Form.Control
              type="file"
              onChange={(e) => setMonthlyReport(e.target.files[0])}
            />

          </Form.Group>

            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setMonthlyReportModalShow(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleAddMonthlyReport}>Add Monthly Report</Button>
          </Modal.Footer>
        </Modal>

        {/* Updates Modal */}
        <Modal show={updatesModalShow} onHide={() => setUpdatesModalShow(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Design Upload History</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {taskUpdates.length === 0 ? (
              <p>No design updates found for this task.</p>
            ) : (
              taskUpdates.slice().reverse().map((update, idx) => (
                <div key={idx} className="mb-4 border-bottom pb-3">
                  {update.feedback ? <p className='text-success'><strong>Feedback:</strong> {update.feedback}</p> : ''}
                  {/* <p><strong>Description:</strong> {update.description}</p> */}
                  <p><strong>Date:</strong> {new Date(update.uploadedAt).toLocaleString()}</p>
                  <div className="d-flex gap-3">
                    {update.exteriorDesign && (
                      <div>
                        <p className="mb-1 fw-bold">Design</p>
                        <img
                          src={`http://localhost:8000/uploads/${update.exteriorDesign}`}
                          alt="Exterior Design"
                          style={{ width: '200px', borderRadius: '8px' }}
                        />
                      </div>
                    )}
                    {update.interiorDesign && (
                      <div>
                        <p className="mb-1 fw-bold">Design/Report</p>
                        <img
                          src={`http://localhost:8000/uploads/${update.interiorDesign}`}
                          alt="Interior Design"
                          style={{ width: '200px', borderRadius: '8px' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </Modal.Body>
        </Modal>
        
        <Modal show={showManpowerModal} onHide={() => setShowManpowerModal(false)}>
  <Modal.Header closeButton>
    <Modal.Title>Add Manpower</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Designation</Form.Label>
        <Form.Select
          name="designation"
          value={manpowerForm.designation}
          onChange={handleManpowerChange}
          required
        >
          <option value="">Select</option>
          <option>Architecture</option>
          <option>Site Engineer</option>
          <option>Supervisor</option>
          <option>Labour</option>
          <option>Contracter</option>
          <option>Plumber</option>
          <option>Electrician</option>
          <option>Carpentar</option>
          <option>Painter</option>
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={manpowerForm.name}
          onChange={handleManpowerChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Contact</Form.Label>
        <Form.Control
          type="text"
          name="contact"
          value={manpowerForm.contact}
          onChange={handleManpowerChange}
          required
        />
      </Form.Group>
    </Form>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onClick={() => setShowManpowerModal(false)}>Cancel</Button>
    <Button variant="primary" onClick={handleAddManpower}>Add Manpower</Button>
  </Modal.Footer>
</Modal>
<Modal show={showMinutesModal} onHide={() => setShowMinutesModal(false)}>
  <Modal.Header closeButton>
    <Modal.Title>Send Minutes</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Upload Minutes (Image or PDF)</Form.Label>
        <Form.Control
          type="file"
          accept="image/*,.pdf"
          onChange={(e) => setMinutesText(e.target.files[0])}
        />
      </Form.Group>
    </Form>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onClick={() => setShowMinutesModal(false)}>Cancel</Button>
    <Button
      variant="primary"
      onClick={async () => {
        if (!minutesText) {
          alert("Please upload a file.");
          return;
        }

        const formData = new FormData();
        formData.append("minutes", minutesText);

        try {
          await axiosInstance.post(`/task/send-minutes/${selectedTask._id}`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            }
          });
          alert("Minutes sent successfully!");
          setShowMinutesModal(false);
          setMinutesText(null);
        } catch (err) {
          console.error("Failed to send minutes:", err);
          alert("Error sending minutes");
        }
      }}
    >
      Upload
    </Button>
  </Modal.Footer>
</Modal>

      </Container>
    </DashboardLayout>
  );
}
