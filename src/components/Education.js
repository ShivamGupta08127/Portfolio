import React from 'react';
import { motion } from 'framer-motion';
import './Education.css';

const Education = () => {
  const education = [
    {
      institution: 'KIPM College of Engineering & Technology',
      degree: 'B.Tech in Computer Science and Engineering',
      location: 'Gorakhpur, Uttar Pradesh',
      period: 'July 2021 - July 2025',
      icon: 'fas fa-graduation-cap',
    },
  ];

  return (
    <section id="education" className="education">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Education
      </motion.h2>

      <motion.div
        className="education-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {education.map((edu, index) => (
          <motion.div
            key={index}
            className="education-card"
            whileHover={{ scale: 1.02 }}
          >
            <div className="education-icon">
              <i className={edu.icon}></i>
            </div>
            <div className="education-content">
              <h3 className="education-degree">{edu.degree}</h3>
              <h4 className="education-institution">{edu.institution}</h4>
              <p className="education-location">
                <i className="fas fa-map-marker-alt"></i> {edu.location}
              </p>
              <p className="education-period">
                <i className="fas fa-calendar"></i> {edu.period}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;

