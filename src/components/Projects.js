import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Photo Metadata & Search Platform',
      description:
        'Built a full-stack application with FastAPI backend and React frontend for organization and search. Leveraged OpenAI GPT-4 Vision API to automatically extract comprehensive metadata from images (descriptions, tags, locations, objects, people, colors, weather, scene types). Implemented MongoDB-based search functionality with multi-field text search across metadata attributes, enabling natural language query-based image retrieval.',
      technologies: ['Python', 'FastAPI', 'React', 'MongoDB', 'OpenAI GPT-4 Vision API'],
      features: [
        'Full-stack application with FastAPI and React',
        'AI-powered metadata extraction using GPT-4 Vision',
        'Comprehensive image analysis (descriptions, tags, locations, objects, people, colors, weather, scene types)',
        'MongoDB-based multi-field text search',
        'Natural language query-based image retrieval',
      ],
      github: 'https://github.com/shivamGupta08127/photo-grouping',
      demo: '#',
    },
    {
      title: 'E-Commerce Web Application',
      description:
        'Designed and developed a fully functional e-commerce web application featuring dynamic product listings, shopping cart functionality, and a streamlined checkout flow. Implemented responsive UI components to ensure seamless user experience across different devices. Focused on usability and performance optimization, improving page load times and navigation efficiency.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'REST Concepts'],
      features: [
        'Dynamic product listings',
        'Shopping cart functionality',
        'Streamlined checkout flow',
        'Responsive design',
        'Performance optimization',
      ],
      github: 'https://github.com/ShivamGupta08127',
      demo: '#',
    },
    {
      title: 'Personal Portfolio Website',
      description:
        'Developed a responsive portfolio website using ReactJS, showcasing projects, skills, and achievements. Implemented component-based architecture and smooth client-side navigation to enhance maintainability.',
      technologies: ['ReactJS', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Responsive design',
        'Component-based architecture',
        'Smooth navigation',
        'Modern UI/UX',
      ],
      github: 'https://github.com/ShivamGupta08127',
      demo: 'https://shivam-gupta-3llv.onrender.com',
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="projects">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>

      <motion.div
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            variants={cardVariants}
            whileHover={{ y: -5 }}
          >
            <div className="project-header">
              <div className="project-icon">
                <i className="fas fa-folder"></i>
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live Demo"
                >
                  <i className="fas fa-external-link-alt"></i>
                </a>
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-features">
              <h4>Key Features:</h4>
              <ul>
                {project.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-technologies">
              {project.technologies.map((tech, techIndex) => (
                <span key={techIndex} className="project-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;

