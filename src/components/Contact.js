import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section className="contact section">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-content">
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            Have a project in mind or want to collaborate? I'd love to hear from you! 
            Feel free to reach out using the contact form or connect with me on social media.
          </p>
          
          <div className="contact-details">
            <div className="contact-item">
              <span className="icon">📧</span>
              <div>
                <h4>Email</h4>
                <p>ayiraalston1@gmail.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">💼</span>
              <div>
                <h4>LinkedIn</h4>
                <p>linkedin.com/in/ayiraalston</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">🐙</span>
              <div>
                <h4>GitHub</h4>
                <p>github.com/ayiraalston</p>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary">Send Message</button>
          
          {submitted && (
            <div className="success-message">
              ✓ Thanks for reaching out! I'll get back to you soon.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
