
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <h2>Contact Us</h2>
      <p>Get in touch with Student Hub.</p>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Contact Information</h3>

          <p> Email: studenthub@gmail.com</p>
          <p> Phone: +92 300 1234567</p>
          <p> Location: Pakistan</p>
        </div>

        <div className="contact-form">
          <h3>Send Us a Message</h3>

          <form>
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" />

            <label>Your Email</label>
            <input type="email" placeholder="Enter your email" />

            <label>Message</label>
            <textarea placeholder="Write your message"></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
