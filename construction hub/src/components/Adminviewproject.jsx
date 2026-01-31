import React, { useEffect, useState } from "react";
// import axios from "../../axios";
import {
  Table,
  Container,
  Spinner,
  Alert,
  Button,
  Modal,
  Form,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
// import AdminSidebar from "./AdminSidebar";
// import AdminNav from "./AdminNav";
import { Link, useNavigate } from "react-router-dom";
import { FaAddressBook, FaCalendar, FaCashRegister, FaChartBar, FaFileAlt, FaPaypal, FaRegCalendarAlt, FaTasks, FaTeamspeak, FaTimes, FaUsers } from "react-icons/fa";
import axios from "axios";
import AdminNav from "./navbar";
import AdminSidebar from "./sidebar";
import axiosInstance from "../../axiosInstance";

function AdminViewProject() {
//   const [projects, setProjects] = useState([]);

const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [minutes, setMinutes] = useState([]);
  const [reports, setReports] = useState([]);
  const [team, setTeam] = useState([]);
  const [showTimeScheduleModal, setShowTimeScheduleModal] = useState(false);
  const [timeSchedule, setTimeSchedule] = useState([]);
  
  const [showMinutesModal, setShowMinutesModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axiosInstance.get("http://localhost:8000/api/admin/allproject");
        console.log(response);
        
        setProjects(response.data.project);
      } catch (err) {
        setError("Failed to fetch projects.");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleStatusChange = async (projectId, newStatus, index) => {
    try {
      await axiosInstance.put(`/project/${projectId}`, { status: newStatus });
      const updated = [...projects];
      updated[index].status = newStatus;
      setProjects(updated);
    } catch (err) {
      setError("Failed to update project status.");
    }
  };
  const fetchTimeSchedule = async (projectId) => {
    try {
      const res = await axiosInstance.get(`/task/${projectId}/schedule`);
      setTimeSchedule(res.data.shedule || []);
      setShowTimeScheduleModal(true);
    } catch (err) {
      setError("Failed to fetch time schedule.");
    }
  };
  
  const handlePaymentUpdate = (projectId, index) => {
    setSelectedProject({ id: projectId, index });
    setShowModal(true);
  };

  const handleModalSubmit = async () => {
    try {
      const res = await axiosInstance.put(
        `/project/${selectedProject.id}/payment`,
        { amountPaid: paymentAmount }
      );

      const updated = [...projects];
      updated[selectedProject.index].status = res.data.status;
      updated[selectedProject.index].balance = res.data.balance;
      updated[selectedProject.index].paid =
        (updated[selectedProject.index].paid || 0) + parseFloat(paymentAmount);
      setProjects(updated);
      setShowModal(false);
      setPaymentAmount("");

      const receipt = await axiosInstance.post(
        `/project/${selectedProject.id}/receipt`,
        { amountPaid: paymentAmount },
        { responseType: "blob" }
      );

      const blob = new Blob([receipt.data], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = `receipt-${selectedProject.id}.pdf`;
      link.click();
    } catch (err) {
      console.error("Payment update failed:", err);
      setError("Failed to update payment or generate receipt.");
    }
  };

  const fetchMinutes = async (projectId) => {
    try {
      const res = await axiosInstance.get(`/task/${projectId}/minutes`);
      console.log(res);
      
      setMinutes(res.data.minutes || []);
      setShowMinutesModal(true);
    } catch (err) {
      setError("Failed to fetch minutes.");
    }
  };

  const fetchReports = async (projectId) => {
    try {
      const res = await axiosInstance.get(`/task/${projectId}/monthly-reports`);
      setReports(res.data.reports || []);
      setShowReportsModal(true);
    } catch (err) {
      setError("Failed to fetch reports.");
    }
  };

  const fetchTeam = async (projectId) => {
    try {
      const res = await axiosInstance.get(`/task/${projectId}/team`);
      console.log(res);
      
      setTeam(res.data.team || []);
      setShowTeamModal(true);
    } catch (err) {
      setError("Failed to fetch team details.");
    }
  };

  return (
    <>
      <AdminNav />
      <div style={{ display: "flex" }}>
        <AdminSidebar />
        <Container className="mt-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="text-warning fw-bold m-0">All Projects</h3>
            <Link to={"/adminaddproject"}>
              <Button variant="warning" className="fw-bold shadow-sm px-4 py-2">
                + Add
              </Button>
            </Link>
          </div>

          {/* {loading && <Spinner animation="border" variant="primary" />} */}
          {error && <Alert variant="danger">{error}</Alert>}

          {!error && (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Project Name</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Client</th>
                  <th>Budget</th>
                  <th>Paid</th>
                  <th>Action</th><th>More</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj, index) => (
                  <tr key={proj._id}>
                    <td>{index + 1}</td>
                    <td>{proj.projectName}</td>
                    <td>{proj.projectType}</td>
                    <td>
                      <select
                        className="form-select"
                        value={proj.status}
                        onChange={(e) =>
                          handleStatusChange(proj._id, e.target.value, index)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="in-progress">Ongoing</option>
                        <option value="Completed">Completed</option>
                        <option value="On Hold">On Hold</option>
                      </select>
                    </td>
                    <td>
                      {proj.client?.firstname} {proj.client?.place}
                    </td>
                    <td>₹{proj.budget?.toLocaleString() || 0}</td>
                    <td>₹{proj.paid?.toLocaleString() || 0}</td>
                    <td>
                      {/* <Button
                        variant="secondary"
                        className=" mb-1"
                        onClick={() => navigate(/projects/${proj._id}/tasks)}
                      >
                        Tasks
                      </Button> */}
                      <OverlayTrigger placement="top" overlay={<Tooltip>Tasks</Tooltip>}>
                        <Button variant="success" size="sm" className="me-1" onClick={() => { navigate(`/projects/${proj._id}/tasks`)}}>
                        <FaTasks/>
                        </Button>
                      </OverlayTrigger>
                      {/* <Button
                        variant="info"
                        className=" mb-1"
                        onClick={() => navigate(/projects/${proj._id}/schedule)}
                      >
                       
                      </Button> */}
                      <OverlayTrigger placement="top" overlay={<Tooltip>Project Shedule</Tooltip>}>
                        <Button variant="warning" size="sm" className="me-1" onClick={() => {  navigate(`/projects/${proj._id}/schedule`)}}>
                        <FaCalendar/>
                        </Button>
                      </OverlayTrigger>
                      {/* <Button
                        variant="success"
                        className=" mb-1"
                        onClick={() => handlePaymentUpdate(proj._id, index)}
                      >
                         
                      </Button> */}
                      <OverlayTrigger placement="top" overlay={<Tooltip>Mark Payment</Tooltip>}>
                        <Button variant="primary" size="sm" className="me-1" onClick={() => { handlePaymentUpdate(proj._id, index) }}>
                        <FaCashRegister/>
                        </Button>
                      </OverlayTrigger>
                      {/* <Button
                        variant="dark"
                        className=" mb-1"
                        onClick={() => fetchMinutes(proj._id)}
                      >
                        <FaAddressBook/>
                      </Button> */}
                     
                    </td>
                    <td>
                    <OverlayTrigger placement="top" overlay={<Tooltip>Minutes</Tooltip>}>
                        <Button variant="dark" size="sm" className="me-1" onClick={() => { fetchMinutes(proj._id); }}>
                          <FaFileAlt />
                        </Button>
                      </OverlayTrigger>
                      <OverlayTrigger placement="top" overlay={<Tooltip>Time Schedule</Tooltip>}>
  <Button
    variant="success"
    size="sm"
    className="me-1"
    onClick={() => fetchTimeSchedule(proj._id)}
  >
    <FaRegCalendarAlt />
  </Button>
</OverlayTrigger>

                      {/* <Button
                        variant="primary"
                        className=" mb-1"
                        onClick={() => fetchReports(proj._id)}
                      >
                        Reports
                      </Button> */}
                      <OverlayTrigger placement="top" overlay={<Tooltip>Monthly Report</Tooltip>}>
                        <Button variant="info" size="sm" className="me-1" onClick={() => { fetchReports(proj._id); }}>
                          <FaChartBar />
                        </Button>
                      </OverlayTrigger>
    
                      {/* <Button
                        variant="warning"
                        className="mb-1"
                        onClick={() => fetchTeam(proj._id)}
                      >
                        Team
                      </Button> */}
                      <OverlayTrigger placement="top" overlay={<Tooltip>Team</Tooltip>}>
                        <Button variant="primary" size="sm" className="me-1" onClick={() => {fetchTeam(proj._id); }}>
                          <FaUsers />
                        </Button>
                      </OverlayTrigger>
                      </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Container>
      </div>

      {/* Payment Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Payment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Amount Paid</Form.Label>
            <Form.Control
              type="number"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              required
              min="1"
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleModalSubmit}>
            Confirm & Generate Receipt
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Minutes Modal */}
      <Modal show={showMinutesModal} onHide={() => setShowMinutesModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Minutes of Meeting</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        {minutes && minutes.length > 0 ? (
      <ul>
        {minutes.map((minute) => (
          <li key={minute._id} className="item">
            <p><strong>Filename:</strong> {minute.filename}</p>
            <a href={`http://localhost:8000/uploads/minutes/${minute.filename}`} target="_blank" rel="noreferrer">
        {minute.filename}
      </a>{" "}
            <p><strong>Uploaded At:</strong> {new Date(minute.uploadedAt).toLocaleString()}</p>
            {/* <p><strong>ID:</strong> {minute._id}</p> */}
          </li>
        ))}
      </ul>
    ) : (
      <p>No Minutes in this project</p> // Fallback message if no items
    )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowMinutesModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Reports Modal (Flat array) */}
      <Modal show={showReportsModal} onHide={() => setShowReportsModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Monthly Reports</Modal.Title>
        </Modal.Header>
        

       
        <Modal.Body>
        {reports && reports.length==0?(<p>No Reports</p>):(
        <ul>
  {reports.map((report) => (
    <li key={report._id}>
      <a href={`http://localhost:8000/uploads/monthlyReports/${report.filename}`} target="_blank" rel="noreferrer">
        {report.filename}
      </a>{" "}
      — {new Date(report.uploadedAt).toLocaleDateString()}
    </li>
  ))}
</ul>
)
}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowReportsModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Team Modal (Flat array) */}
      <Modal show={showTeamModal} onHide={() => setShowTeamModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Team Members</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        {team.length === 0 ? (
  <p>No team members</p>
) : (
        <ul className="space-y-2">
  {team.map((member) => (
    <li key={member._id} className="border p-2 rounded-md">
      <p><strong>Name:</strong> {member.name}</p>
      <p><strong>Designation:</strong> {member.designation}</p>
      <p><strong>Contact:</strong> {member.contact}</p>
    </li>
  ))}

</ul>
)}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowTeamModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal show={showTimeScheduleModal} onHide={() => setShowTimeScheduleModal(false)} size="lg" centered>
  <Modal.Header closeButton>
    <Modal.Title>Time Schedule</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    {timeSchedule.length === 0 ? (
      <p>No schedule available</p>
    ) : (
      <ul className="list-group">
        {timeSchedule.map((entry, index) => (
          <li key={index} className="list-group-item">
            <p><strong>Date:</strong> {new Date(entry.date).toLocaleDateString()}</p>
            
          </li>
        ))}
      </ul>
    )}
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onClick={() => setShowTimeScheduleModal(false)}>
      Close
    </Button>
  </Modal.Footer>
</Modal>

    </>
  );
}

export default AdminViewProject;