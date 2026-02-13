import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import profileImg from '../../assets/profile.jpg';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = [
    "Software Product Engineer", 
    "MERN Stack Developer", 
    "Flutter Enthusiast", 
    "Rust Backend Developer",
    "Real-Time Systems Architect"
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section className="hero-section">
      <div className="hero-bg-blur-1"></div>
      <div className="hero-bg-blur-2"></div>

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-text-container"
        >
          <span className="hero-greeting">Hello, I am</span>

          <motion.div 
            className="profile-image-container"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
          >
            <div className="profile-image-wrapper">
              <img src={profileImg} alt="Ranjan M" className="profile-image" />
            </div>
          </motion.div>
          
          <h1 className="hero-name">Ranjan M</h1>
          <h2 className="hero-title">
            I am a <span className="highlight typewriter-text">{text}</span>
            <span className="cursor">|</span>
          </h2>
          <p className="hero-description">
            Building scalable systems and real-time applications. <br />
            Passionate about backend architecture, system design, and creating high-performance digital experiences.
          </p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me <Mail size={20} />
            </a>
          </div>

          <div className="hero-socials">
             <motion.a 
               whileHover={{ scale: 1.1, translateY: -3 }}
               href="https://github.com" 
               target="_blank"
               className="social-icon"
             >
               <Github size={24} />
             </motion.a>
             <motion.a 
               whileHover={{ scale: 1.1, translateY: -3 }}
               href="https://linkedin.com" 
               target="_blank"
               className="social-icon"
             >
               <Linkedin size={24} />
             </motion.a>
             <motion.a 
               whileHover={{ scale: 1.1, translateY: -3 }}
               href="mailto:ranjan.m@example.com" 
               className="social-icon"
             >
               <Mail size={24} />
             </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
