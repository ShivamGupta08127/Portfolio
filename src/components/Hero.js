import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const roles = [
  'Full Stack Java Developer',
  'React.js Developer',
  'Spring Boot Developer',
  'Software Engineer',
  'Intern @ KodNest',
];

const Hero = () => {
  const [imageError, setImageError] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [rotation, setRotation] = useState({ rotateX: 0, rotateY: 0 });
  const avatarRef = useRef(null);

  useEffect(() => {
    const currentRole = roles[currentIndex];
    const currentLength = displayText.length;
    const isComplete = currentLength === currentRole.length && !isDeleting;

    if (isComplete) {
      // Wait before starting to delete
      const deleteTimeout = setTimeout(() => {
        setIsDeleting(true);
        setTypingSpeed(50);
      }, 2000);
      return () => clearTimeout(deleteTimeout);
    }

    if (isDeleting && currentLength === 0) {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(100);
      return;
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, currentLength - 1));
      } else {
        setDisplayText(currentRole.substring(0, currentLength + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, typingSpeed]);

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!avatarRef.current) return;

      const rect = avatarRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      const rotateY = (mouseX / (rect.width / 2)) * 20; // Max 20 degrees
      const rotateX = -(mouseY / (rect.height / 2)) * 20; // Max 20 degrees (negative for natural rotation)

      setRotation({ rotateX, rotateY });
    };

    const handleMouseLeave = () => {
      setRotation({ rotateX: 0, rotateY: 0 });
    };

    const avatarElement = avatarRef.current;
    if (avatarElement) {
      avatarElement.addEventListener('mousemove', handleMouseMove);
      avatarElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (avatarElement) {
        avatarElement.removeEventListener('mousemove', handleMouseMove);
        avatarElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="hero-avatar" ref={avatarRef}>
            <div className="glow-blob"></div>
            <div className="glow-blob-outer"></div>
            <div 
              className="avatar-circle"
              style={{
                transform: `perspective(1000px) rotateX(${rotation.rotateX}deg) rotateY(${rotation.rotateY}deg)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              {!imageError ? (
                <img 
                  src="/images/WhatsApp Image 2025-04-21 at 22.35.33_99b8d92c.jpg" 
                  alt="Shivam Gupta" 
                  className="avatar-image"
                  onError={() => setImageError(true)}
                />
              ) : (
                <i className="fas fa-user"></i>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Shivam Gupta
          </motion.h1>

          <motion.h2
            className="hero-role"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="role-text">
              {displayText}
              <span className="cursor">|</span>
            </span>
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="description-text">
              {(() => {
                const descriptionParts = [
                  { text: 'Passionate', highlight: false },
                  { text: 'full-stack developer', highlight: true },
                  { text: 'specializing in', highlight: false },
                  { text: 'Java', highlight: true },
                  { text: ', ', highlight: false, isPunctuation: true },
                  { text: 'Spring Boot', highlight: true },
                  { text: ', and ', highlight: false, isPunctuation: true },
                  { text: 'React.js', highlight: true },
                  { text: '.', highlight: false, isPunctuation: true },
                  { text: 'Building', highlight: false, isNewLine: true },
                  { text: 'scalable web applications', highlight: true },
                  { text: 'with', highlight: false },
                  { text: 'modern technologies', highlight: true },
                  { text: 'and', highlight: false },
                  { text: 'best practices', highlight: true },
                  { text: '.', highlight: false, isPunctuation: true },
                  { text: 'Currently working on', highlight: false, isNewLine: true },
                  { text: 'enterprise-level projects', highlight: true },
                  { text: 'while continuously', highlight: false },
                  { text: 'learning and growing', highlight: true },
                  { text: '.', highlight: false, isPunctuation: true },
                ];

                let wordIndex = 0;
                return descriptionParts.map((part, index) => {
                  if (part.isPunctuation) {
                    return <span key={index}>{part.text}</span>;
                  }
                  if (part.isNewLine) {
                    return <React.Fragment key={index}><br /><span className={`desc-word ${part.highlight ? 'highlight-tech' : ''}`} style={{ '--word-index': wordIndex++ }}>{part.text}</span> </React.Fragment>;
                  }
                  return (
                    <span
                      key={index}
                      className={`desc-word ${part.highlight ? 'highlight-tech' : ''}`}
                      style={{ '--word-index': wordIndex++ }}
                    >
                      {part.text}{' '}
                    </span>
                  );
                });
              })()}
            </span>
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.button
              className="btn btn-primary"
              onClick={() => scrollToSection('#projects')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.button>
            <motion.button
              className="btn btn-secondary"
              onClick={() => scrollToSection('#contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          <motion.div
            className="hero-social"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a
              href="https://www.linkedin.com/in/shivam-gupta-gkp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://github.com/ShivamGupta08127?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="mailto:shivamgulabgupta@gmail.com"
              aria-label="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, repeat: Infinity, duration: 2 }}
      >
        <i className="fas fa-chevron-down"></i>
      </motion.div>
    </section>
  );
};

export default Hero;

