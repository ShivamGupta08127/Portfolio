import React from 'react';
import { motion } from 'framer-motion';
import './Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      title: 'NSS Member',
      description:
        'Participated in cleanliness drives, contributing to community development and environmental awareness as a Member of NSS (National Service Scheme) group.',
      icon: 'fas fa-hands-helping',
    },
    {
      title: 'College Cricket Team',
      description:
        "Actively participated as a player in the college cricket team, contributing significantly to the team's success and helping secure victories in multiple matches.",
      icon: 'fas fa-trophy',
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
    <section id="achievements" className="achievements">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Achievements & Activities
      </motion.h2>

      <motion.div
        className="achievements-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            className="achievement-card"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="achievement-icon">
              <i className={achievement.icon}></i>
            </div>
            <h3 className="achievement-title">{achievement.title}</h3>
            <p className="achievement-description">{achievement.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Achievements;

