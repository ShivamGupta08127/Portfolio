import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: 'fas fa-code',
      skills: ['Java', 'Python', 'JavaScript'],
    },
    {
      title: 'Frameworks',
      icon: 'fas fa-layer-group',
      skills: ['Spring Boot', 'ReactJS', 'Hibernate'],
    },
    {
      title: 'Databases',
      icon: 'fas fa-database',
      skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'Redis'],
    },
    {
      title: 'Tools & Other Skills',
      icon: 'fas fa-tools',
      skills: [
        'Data Structures & Algorithms',
        'HTML',
        'CSS',
        'Git',
        'RESTful APIs',
        'Excel',
        'Word',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="skills" className="skills">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.h2>

      <motion.div
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            className="skill-category"
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="category-header">
              <div className="category-icon">
                <i className={category.icon}></i>
              </div>
              <h3 className="category-title">{category.title}</h3>
            </div>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  className="skill-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;

