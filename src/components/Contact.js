import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    window.location.href = `mailto:shivamgulabgupta@gmail.com?subject=Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}`;
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      label: 'Email',
      value: 'shivamgulabgupta@gmail.com',
      icon: 'fas fa-envelope',
      link: 'mailto:shivamgulabgupta@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/shivam-gupta-gkp',
      icon: 'fab fa-linkedin',
      link: 'https://www.linkedin.com/in/shivam-gupta-gkp',
    },
    {
      label: 'GitHub',
      value: 'github.com/ShivamGupta08127',
      icon: 'fab fa-github',
      link: 'https://github.com/ShivamGupta08127?tab=repositories',
    },
    {
      label: 'Phone',
      value: '+91 8127373312',
      icon: 'fas fa-phone',
      link: 'tel:+918127373312',
    },
  ];

  return (
    <section id="contact" className="contact">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Get In Touch
      </motion.h2>

      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            I'm always open to discussing new opportunities, interesting projects, or just having a
            chat about technology. Feel free to reach out!
          </p>

          <div className="contact-details">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : '_self'}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                className="contact-item"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="contact-icon">
                  <i className={info.icon}></i>
                </div>
                <div className="contact-text">
                  <span className="contact-label">{info.label}</span>
                  <span className="contact-value">{info.value}</span>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="social-links">
            <motion.a
              href="https://www.linkedin.com/in/shivam-gupta-gkp"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="fab fa-linkedin"></i>
            </motion.a>
            <motion.a
              href="https://github.com/ShivamGupta08127?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="fab fa-github"></i>
            </motion.a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              placeholder="Your message here..."
            ></textarea>
          </div>

          <motion.button
            type="submit"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>

      <motion.div
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <p>
          Designed & Built by <span className="footer-name">Shivam Gupta</span>
        </p>
        <p className="footer-year">© {new Date().getFullYear()}</p>
      </motion.div>
    </section>
  );
};

export default Contact;

