
import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>StudentHub</h2>
      <p className="sidebar-subtitle">Student Management</p>

      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/add-student">Add Student</NavLink>
        <NavLink to="/students">All Students</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
