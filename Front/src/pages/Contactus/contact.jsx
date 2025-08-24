import React from 'react';
import './contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      {/* Floating background shapes */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>

      <h2 className="contact-title">Contact Us</h2>

      <div className="contact-card">
        <p className="contact-subtitle">
          Have questions or need support? We're here to help you!
        </p>

        <div className="contact-row">
          <div className="contact-column">
            <h5>Katore Priyanka</h5>
            <p><strong>Email:</strong> priyankakatore12@gmail.com</p>
            <p><strong>Phone:</strong> +91-8010617435</p>
          </div>

          <div className="contact-column">
            <h5>Sakshi Shete</h5>
            <p><strong>Email:</strong> sakshishete2019@gmail.com</p>
            <p><strong>Phone:</strong> +91-9112949431</p>
          </div>
        </div>

        <div className="contact-row" style={{ marginTop: '30px' }}>
          <div className="contact-column" style={{ maxWidth: '400px' }}>
            <h5>Support Hours</h5>
            <ul>
              <li><strong>Monday to Friday:</strong> 9:00 AM – 6:00 PM</li>
              <li><strong>Saturday:</strong> 10:00 AM – 2:00 PM</li>
              <li><strong>Sunday:</strong> Closed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
