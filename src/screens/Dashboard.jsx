
import "./Dashboard.css";
import { Link } from "react-router-dom";

function Dashboard({ students = [] }) {
  const safeStudents = Array.isArray(students) ? students : [];

  const total = safeStudents.length;

  const active = safeStudents.filter(
    (s) => s.status?.toLowerCase() === "active"
  ).length;

  const inactive = safeStudents.filter(
    (s) => s.status?.toLowerCase() === "inactive"
  ).length;

  const courses = [
    ...new Set(
      safeStudents
        .map((s) => s.course?.trim())
        .filter(Boolean)
    ),
  ];

  const recentStudents = [...safeStudents].slice(-5).reverse();

  return (
    <div className="dashboard">
      <div className="dashboard-welcome">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back, Admin! Here's your institution overview.</p>
        </div>
        <span className="dashboard-date">
          StudentHub Management Portal
        </span>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card total-card">
          <div className="card-icon">👥</div>
          <h3>Total Students</h3>
          <h2>{total}</h2>
          <p>Registered students</p>
        </div>

        <div className="dashboard-card active-card">
          <div className="card-icon">✓</div>
          <h3>Active Students</h3>
          <h2>{active}</h2>
          <p>Currently active</p>
        </div>

        <div className="dashboard-card inactive-card">
          <div className="card-icon">⊘</div>
          <h3>Inactive Students</h3>
          <h2>{inactive}</h2>
          <p>Currently inactive</p>
        </div>

        <div className="dashboard-card course-card">
          <div className="card-icon">📚</div>
          <h3>Total Courses</h3>
          <h2>{courses.length}</h2>
          <p>Available courses</p>
        </div>
      </div>

      <div className="dashboard-sections">
        <section className="recent-section">
          <div className="section-heading">
            <h2>Recent Students</h2>
            <span>Latest 5 records</span>
          </div>

          {recentStudents.length > 0 ? (
            <div className="recent-students">
              {recentStudents.map((student, index) => (
                <div className="recent-student" key={student.id ?? index}>
                  <div className="student-avatar">
                    {student.name?.charAt(0).toUpperCase() || "S"}
                  </div>

                  <div className="recent-student-info">
                    <strong>{student.name || "Unnamed Student"}</strong>
                    <small>{student.course || "No course"}</small>
                  </div>

                  <span className={`status ${student.status?.toLowerCase() || ""}`}>
                    {student.status || "Unknown"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-dashboard">
              No students added yet. Start by adding a student.
            </p>
          )}
        </section>

        <section className="quick-actions">
          <h2>Quick Actions</h2>
          <p>Manage your student records easily.</p>
          <Link to="/add-student">＋ Add New Student</Link>
          <Link to="/all-students">View All Students →</Link>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;