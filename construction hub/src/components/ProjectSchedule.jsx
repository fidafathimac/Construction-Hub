import React, { useEffect, useState } from "react";
import { Table, Container, Button, Spinner, Alert } from "react-bootstrap";
import axiosInstance from "../../axiosInstance";
import { useParams } from "react-router-dom";
import AdminNav from "./navbar";
import AdminSidebar from "./sidebar";



function ProjectSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { projectId } = useParams();
  const [sortOrder, setSortOrder] = useState("asc");
  const [sortedBy, setSortedBy] = useState("");

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const response = await axiosInstance.get(`/schedule/${projectId}`);
        const sorted = response.data.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
        setSchedule(sorted);
      } catch (err) {
        setError("Failed to fetch project schedule.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [projectId]);

  const formatDateForInput = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return isNaN(d) ? "" : d.toISOString().split("T")[0];
  };

  const handleCellChange = (value, rowIndex, columnName) => {
    const updatedSchedule = [...schedule];
    updatedSchedule[rowIndex][columnName] = value;

    const { startDate, endDate } = updatedSchedule[rowIndex];
    if ((columnName === "startDate" || columnName === "endDate") && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (!isNaN(start) && !isNaN(end) && end >= start) {
        const days = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
        updatedSchedule[rowIndex].daysNeeded = days;
      } else {
        updatedSchedule[rowIndex].daysNeeded = "";
      }
    }

    setSchedule(updatedSchedule);
  };

  const handleKeyDown = async (e, rowIndex) => {
    if (e.key === "Enter") {
      const updatedTask = schedule[rowIndex];

      if (!updatedTask.title) {
        setError("Title is required.");
        return;
      }

      try {
        if (!updatedTask._id) {
          const response = await axiosInstance.post(`/schedule/${projectId}`, updatedTask);
          const updatedSchedule = [...schedule];
          updatedSchedule[rowIndex] = response.data;
          setSchedule(updatedSchedule);
        } else {
          await axiosInstance.put(`/schedule/${projectId}/schedule/${updatedTask._id}`, updatedTask);
        }
      } catch (err) {
        setError("Failed to save schedule.");
      }
    }
  };

  const handleSort = (field) => {
    const sortedData = [...schedule];
    const direction = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(direction);
    setSortedBy(field);

    sortedData.sort((a, b) => {
      const dateA = new Date(a[field]);
      const dateB = new Date(b[field]);
      return direction === "asc" ? dateA - dateB : dateB - dateA;
    });

    setSchedule(sortedData);
  };

  const handleStatusToggle = async (task, index) => {
    const updatedSchedule = [...schedule];
    const newStatus = task.status === "completed" ? "pending" : "completed";

    try {
      await axiosInstance.put(`/schedule/${projectId}/schedule/${task._id}`, {
        ...task,
        status: newStatus,
      });

      updatedSchedule[index].status = newStatus;
      setSchedule(updatedSchedule);
    } catch (err) {
      setError("Failed to update task status.");
    }
  };

  const handleDelete = async (taskId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) return;
  
    try {
      const re = await axiosInstance.delete(`/schedule/${projectId}/schedule/${taskId}`);
      console.log(re);
      setSchedule(schedule.filter((task) => task._id !== taskId));
    } catch (err) {
      setError("Failed to delete task.");
    }
  };
  

  const renderCell = (task, index, field, type = "text") => {
    const isEditable = !task._id;

    if (field === "daysNeeded") {
      return (
        <input
          type="number"
          value={task[field] || ""}
          className="form-control"
          disabled
        />
      );
    }

    if (isEditable) {
      return (
        <input
          type={type}
          value={task[field] || ""}
          onChange={(e) => handleCellChange(e.target.value, index, field)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="form-control"
        />
      );
    } else {
      if (field === "startDate" || field === "endDate") {
        return formatDateForInput(task[field]);
      }
      return task[field];
    }
  };

  return (
    <>
     <AdminNav/>
      <div style={{ display: "flex" }}>
        <AdminSidebar />
        <Container className="mt-4">
          <h3 className="text-warning fw-bold mb-4">Project Schedule</h3>

          {loading && <Spinner animation="border" variant="primary" />}
          {error && <Alert variant="danger">{error}</Alert>}

          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th onClick={() => handleSort("startDate")} style={{ cursor: "pointer" }}>
                  Start Date {sortedBy === "startDate" && (sortOrder === "asc" ? "↑" : "↓")}
                </th>
                <th onClick={() => handleSort("endDate")} style={{ cursor: "pointer" }}>
                  End Date {sortedBy === "endDate" && (sortOrder === "asc" ? "↑" : "↓")}
                </th>
                <th>Days Needed</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((task, index) => (
                <tr key={task._id || index}>
                  <td>{index + 1}</td>
                  <td>{renderCell(task, index, "title")}</td>
                  <td>{renderCell(task, index, "startDate", "date")}</td>
                  <td>{renderCell(task, index, "endDate", "date")}</td>
                  <td>{renderCell(task, index, "daysNeeded", "number")}</td>
                  <td style={{ textAlign: "center" }}>
                    {task._id ? (
                      <input
                        type="checkbox"
                        checked={task.status === "completed"}
                        onChange={() => handleStatusToggle(task, index)}
                      />
                    ) : (
                      "-"
                    )}
                    {/* {task.status === "completed" && " ✅"} */}
                  </td>
                  <td>
                    {task._id && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Button
            variant="primary"
            onClick={() =>
              setSchedule([
                ...schedule,
                { title: "", startDate: "", endDate: "", daysNeeded: "", status: "pending" },
              ])
            }
          >
            Add New Schedule
          </Button>
        </Container>
      </div>
    </>
  );
}

export default ProjectSchedule;