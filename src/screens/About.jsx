
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <div className="about-heading">
        <span className="about-label">ABOUT OUR PROJECT</span>
        <h1>About StudentHub</h1>
        <p>
          A simple and efficient platform to manage student
          information in one place.
        </p>
      </div>

      <div className="about-card">
        <h2>Who We Are</h2>
        <p>
          StudentHub is a Student Management System developed
          to make student record management easier, faster
          and more organized. It allows administrators to
          add, view, update and delete student records.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div className="about-icon"></div>
          <h3>Our Purpose</h3>
          <p>
            To provide an easy way to manage student records
            and reduce manual work.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon"></div>
          <h3>Our Goal</h3>
          <p>
            To make student information accessible,
            organized and easy to maintain.
          </p>
        </div>
      </div>

      <div className="about-card technology-card">
        <h2>Technologies Used</h2>
        <div className="technology-list">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>React Router</span>
          <span>LocalStorage</span>
        </div>
      </div>

      <div className="about-footer">
        <h3>StudentHub</h3>
        <p>Organize Students. Simplify Management.</p>
        <small>Version 1.0 | Student Management System</small>
      </div>

    </div>
  );
}

export default About;
