import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: 'KodNest Technologies',
      position: 'Full Stack Java Developer Intern',
      location: 'Bengaluru, Karnataka',
      period: 'August 2025 - Present',
      description: [
        'Working as part of a structured full-stack development program focused on building scalable, real-world web applications using Java, Spring Boot, ReactJS, and RESTful APIs, following industry-standard coding practices.',
        'Designed and developed end-to-end web applications involving frontend UI development (ReactJS, HTML, CSS, JavaScript) and backend services (Spring Boot, Hibernate) with secure API integrations and optimized data flow.',
        'Implemented robust data persistence layers using MySQL, Redis and MongoDB, including schema design, query optimization, and integration with RESTful services for seamless client-server communication.',
        'Worked in an Agile/Scrum-based environment, actively participating in sprint planning, daily stand-ups, and code reviews. Used Git for version control and collaborative development.',
      ],
      technologies: ['Java', 'Spring Boot', 'ReactJS', 'Hibernate', 'MySQL', 'MongoDB', 'Redis', 'RESTful APIs', 'Git', 'Agile/Scrum'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="experience" className="experience">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Experience
      </motion.h2>

      <motion.div
        className="experience-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="experience-item"
            variants={itemVariants}
          >
            <div className="timeline-marker"></div>
            <div className="experience-content">
              <div className="experience-header">
                <div>
                  <h3 className="experience-position">{exp.position}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                  <p className="experience-location">
                    <i className="fas fa-map-marker-alt"></i> {exp.location}
                  </p>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>

              <ul className="experience-description">
                {exp.description.map((point, pointIndex) => (
                  <li key={pointIndex}>{point}</li>
                ))}
              </ul>

              <div className="experience-technologies">
                <span className="tech-label">Technologies:</span>
                <div className="tech-tags">
                  {exp.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Experience;

