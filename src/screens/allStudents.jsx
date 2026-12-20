
import "./allStudents.css";
import { useState } from "react";

function AllStudents({ students, setStudents }) {
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);

  // Delete Student
  function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    setStudents(prev => prev.filter(student => student.id !== id));
  }

  // Update Student
  function handleEditSubmit(e) {
    e.preventDefault();

    setStudents(prev =>
      prev.map(student =>
        student.id === editingStudent.id ? editingStudent : student
      )
    );

    setEditingStudent(null);
    alert("Student updated successfully!");
  }

  const courses = [
    ...new Set(students.map(student => student.course).filter(Boolean))
  ];

  // Search and Filters
  const filteredStudents = students.filter(student => {
    const name = (student.name || "").toLowerCase();
    const email = (student.email || "").toLowerCase();

    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase());

    const matchesCourse =
      courseFilter === "All" || student.course === courseFilter;

    const matchesStatus =
      statusFilter === "All" || student.status === statusFilter;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  return (
    <div className="all-students">

      <div className="students-heading">
        <div>
          <h1>All Students</h1>
          <p>Manage, search, edit and delete student records.</p>
        </div>

        <div className="total-students">
          Total Students: <strong>{students.length}</strong>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="student-filters">
        <input
          type="search"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={courseFilter}
          onChange={e => setCourseFilter(e.target.value)}
        >
          <option value="All">All Courses</option>
          {courses.map(course => (
            <option key={course} value={course}>{course}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Edit Form */}
      {editingStudent && (
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <h2>Edit Student</h2>

          <div className="edit-grid">
            <input
              value={editingStudent.name || ""}
              onChange={e => setEditingStudent({
                ...editingStudent, name: e.target.value
              })}
              placeholder="Student Name"
              required
            />

            <input
              type="email"
              value={editingStudent.email || ""}
              onChange={e => setEditingStudent({
                ...editingStudent, email: e.target.value
              })}
              placeholder="Email Address"
              required
            />

            <input
              value={editingStudent.course || ""}
              onChange={e => setEditingStudent({
                ...editingStudent, course: e.target.value
              })}
              placeholder="Course"
              required
            />

            <input
              value={editingStudent.semester || ""}
              onChange={e => setEditingStudent({
                ...editingStudent, semester: e.target.value
              })}
              placeholder="Semester"
              required
            />

            <select
              value={editingStudent.status || "Active"}
              onChange={e => setEditingStudent({
                ...editingStudent, status: e.target.value
              })}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="edit-actions">
            <button type="submit" className="save-btn">
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={() => setEditingStudent(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Students Table */}
      <div className="student-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Semester</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map(student => (
                <tr key={student.id}>
                  <td className="student-name">{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.semester}</td>
                  <td>
                    <span className={`status-badge ${
                      student.status === "Active" ? "active" : "inactive"
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => setEditingStudent({...student})}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-message">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="results-count">
        Showing {filteredStudents.length} of {students.length} students
      </p>

    </div>
  );
}

export default AllStudents;
