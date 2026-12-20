
import "./Dashboard.css";

function Dashboard({ students }) {
  const total = students.length;

  const active = students.filter(
    s => s.status === "Active"
  ).length;

  const inactive = students.filter(
    s => s.status === "Inactive"
  ).length;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to StudentHub Student Management System</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Students</h3>
          <h1>{total}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Active Students</h3>
          <h1>{active}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Inactive Students</h3>
          <h1>{inactive}</h1>
        </div>
      </div>

      <h2>Recent Students</h2>

      {students.length > 0 ? (
        students.slice(-5).reverse().map(student => (
          <p key={student.id}>
            {student.name} — {student.course}
          </p>
        ))
      ) : (
        <p>No students added yet.</p>
      )}
    </div>
  );
}

export default Dashboard;
