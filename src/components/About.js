import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="about" className="about">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      <motion.div
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div className="about-content" variants={itemVariants}>
          <p className="about-text">
            I'm a passionate <strong>Full Stack Java Developer</strong> currently interning at{' '}
            <strong>KodNest Technologies</strong> in Bengaluru. With a strong foundation in computer
            science and hands-on experience in building enterprise-level applications, I specialize
            in creating scalable web solutions using modern technologies.
          </p>

          <p className="about-text">
            My expertise spans across the entire development stack—from designing intuitive user
            interfaces with <strong>React.js</strong> to building robust backend services with{' '}
            <strong>Spring Boot</strong> and <strong>Hibernate</strong>. I'm well-versed in
            working with various databases including <strong>MySQL</strong>, <strong>MongoDB</strong>,{' '}
            <strong>PostgreSQL</strong>, and <strong>Redis</strong>, ensuring optimal data management
            and performance.
          </p>

          <p className="about-text">
            I thrive in <strong>Agile/Scrum</strong> environments, actively participating in sprint
            planning, daily stand-ups, and code reviews. My experience includes developing RESTful
            APIs, implementing secure authentication systems, and optimizing database queries for
            better performance. I'm always eager to learn new technologies and contribute to
            meaningful projects that solve real-world problems.
          </p>

          <p className="about-text">
            Currently pursuing my <strong>B.Tech in Computer Science and Engineering</strong> from
            KIPM College of Engineering & Technology, I combine academic knowledge with practical
            industry experience to deliver high-quality software solutions.
          </p>
        </motion.div>

        <motion.div className="about-highlights" variants={itemVariants}>
          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fas fa-code"></i>
            </div>
            <h3>Full Stack Development</h3>
            <p>Building end-to-end web applications with modern frameworks and best practices</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fas fa-database"></i>
            </div>
            <h3>Database Expertise</h3>
            <p>Working with SQL and NoSQL databases for efficient data management</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fas fa-users"></i>
            </div>
            <h3>Agile Methodology</h3>
            <p>Experienced in Agile/Scrum practices and collaborative development</p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fas fa-rocket"></i>
            </div>
            <h3>Continuous Learning</h3>
            <p>Always exploring new technologies and improving development skills</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;

