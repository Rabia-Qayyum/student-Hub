
import "./allStudents.css";
import { useState, useEffect } from "react";

function allStudents({ students, setStudents }) {
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesCourse =
      courseFilter === "All" || student.course === courseFilter;

    const matchesStatus =
      statusFilter === "All" || student.status === statusFilter;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  const startIndex = (currentPage - 1) * studentsPerPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, courseFilter, statusFilter]);

  useEffect(() => {
    if (currentPage > totalPages && currentPage > 1) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );
    }
  };

  const saveEdit = (e) => {
    e.preventDefault();

    setStudents((prev) =>
      prev.map((student) =>
        student.id === editingStudent.id ? editingStudent : student
      )
    );

    setEditingStudent(null);
    alert("Student updated successfully!");
  };

  return (
    <div className="students-page">
      <div className="page-heading">
        <h1>All Students</h1>
        <p>Manage and organize all registered students.</p>
      </div>

      <div className="student-filters">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="All">All Courses</option>

          {[...new Set(students.map((s) => s.course))].map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="students-table">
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
            {currentStudents.length > 0 ? (
              currentStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.semester}</td>

                  <td>
                    <span
                      className={`status ${student.status.toLowerCase()}`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() =>
                        setEditingStudent({ ...student })
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-students">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination-info">
        Showing{" "}
        {filteredStudents.length === 0 ? 0 : startIndex + 1}
        {" - "}
        {Math.min(
          startIndex + studentsPerPage,
          filteredStudents.length
        )}
        {" of "}
        {filteredStudents.length} students
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={currentPage === i + 1 ? "active-page" : ""}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {editingStudent && (
        <div className="edit-modal">
          <form
            className="edit-modal-content"
            onSubmit={saveEdit}
          >
            <h2>Edit Student</h2>

            <label>Student Name</label>
            <input
              required
              value={editingStudent.name}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  name: e.target.value,
                })
              }
            />

            <label>Email Address</label>
            <input
              required
              type="email"
              value={editingStudent.email}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  email: e.target.value,
                })
              }
            />

            <label>Course</label>
            <input
              required
              value={editingStudent.course}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  course: e.target.value,
                })
              }
            />

            <label>Semester</label>
            <select
              value={editingStudent.semester}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  semester: e.target.value,
                })
              }
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>
                  Semester {num}
                </option>
              ))}
            </select>

            <label>Status</label>
            <select
              value={editingStudent.status}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  status: e.target.value,
                })
              }
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <div className="modal-actions">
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
        </div>
      )}
    </div>
  );
}

export default allStudents;
