import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="page-container fade-in">
      <div className="header-section">
        <h1 className="title">Contact Us</h1>
        <p className="subtitle">Get in touch with our team</p>
      </div>
      <div className="card contact-grid">
        <div className="contact-item">
          <Mail className="contact-icon" size={28} />
          <h3>Email</h3>
          <p>hello@reactapp.local</p>
        </div>
        <div className="contact-item">
          <Phone className="contact-icon" size={28} />
          <h3>Phone</h3>
          <p>+1 (555) 123-4567</p>
        </div>
        <div className="contact-item">
          <MapPin className="contact-icon" size={28} />
          <h3>Address</h3>
          <p>123 React Street, Web City</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
