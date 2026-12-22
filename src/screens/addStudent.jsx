
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./addStudent.css";

function addStudent({ students, setStudents }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    semester: "",
    status: "Active",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      ...formData,
    };

    setStudents((prev) => [...prev, newStudent]);

    alert("Student added successfully!");

    setFormData({
      name: "",
      email: "",
      course: "",
      semester: "",
      status: "Active",
    });

    navigate("/all-students");
  }

  return (
    <div className="add-student">
      <div className="add-heading">
        <h1>Add New Student</h1>
        <p>Enter student information below.</p>
      </div>

      <form onSubmit={handleSubmit} className="student-form">
        <label>Student Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter student name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email address"
          required
        />

        <label>Course</label>
        <input
          type="text"
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="Enter course"
          required
        />

        <label>Semester</label>
        <select
          name="semester"
          value={formData.semester}
          onChange={handleChange}
          required
        >
          <option value="">Select Semester</option>

          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <option key={num} value={num}>
              Semester {num}
            </option>
          ))}
        </select>

        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default addStudent;
