
import "./Dashboard.css";

function Dashboard({ students }) {
  const total = students.length;

  const active = students.filter(
    (s) => s.status === "Active"
  ).length;

  const inactive = students.filter(
    (s) => s.status === "Inactive"
  ).length;

  const courses = [...new Set(students.map((s) => s.course))];

  const recentStudents = [...students].slice(-5).reverse();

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
              {recentStudents.map((student) => (
                <div className="recent-student" key={student.id}>
                  <div className="student-avatar">
                    {student.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="recent-student-info">
                    <strong>{student.name}</strong>
                    <small>{student.course}</small>
                  </div>

                  <span
                    className={`status ${student.status?.toLowerCase()}`}
                  >
                    {student.status}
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
          <a href="/student-Hub/add-student">＋ Add New Student</a>
          <a href="/student-Hub/all-students">View All Students →</a>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
