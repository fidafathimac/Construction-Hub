import React, { useEffect, useState } from 'react';
import { Container, Table, Spinner, Card } from 'react-bootstrap';
import DashboardLayout from './DashboardLayout';
import axiosInstance from '../../../axiosInstance';

function StaffViewShedule() {
  const [scheduleGroups, setScheduleGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const res = await axiosInstance.get('/schedule');
        setScheduleGroups(res.data); // Grouped schedules
      } catch (error) {
        console.error('Error fetching schedules:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  return (
    <DashboardLayout>
      <Container className="my-5">
        <h2 className="text-center mb-4">All Project Schedules</h2>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : scheduleGroups.length > 0 ? (
          scheduleGroups.map((group) => (
            <Card key={group.project._id} className="mb-4 shadow-sm">
              <Card.Header className="bg-light">
                <strong>{group.project.projectName}</strong>
              </Card.Header>
              <Card.Body>
                <p><strong>Type:</strong> {group.project.projectType}</p>
                <p><strong>Location:</strong> {group.project.location}</p>
                <p><strong>Budget:</strong> ₹{group.project.budget}</p>

                <Table bordered responsive>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Start</th>
                      <th>End</th>
                      <th>Days Needed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.schedules.map((s) => (
                      <tr key={s._id}>
                        <td>{s.title}</td>
                        <td>{new Date(s.startDate).toLocaleDateString()}</td>
                        <td>{new Date(s.endDate).toLocaleDateString()}</td>
                        <td>{s.daysNeeded}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          ))
        ) : (
          <p className="text-center">No schedules found.</p>
        )}
      </Container>
    </DashboardLayout>
  );
}

export default StaffViewShedule;
