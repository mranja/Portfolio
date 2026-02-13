import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from '../ui/TiltCard';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          
          <TiltCard className="about-content">
            <p className="about-text">
              I am a <span className="highlight-text">Software Product Engineering student</span> with strong expertise in full-stack development, real-time systems, and scalable backend architecture.
            </p>
            <p className="about-text">
              I specialize in <span className="highlight-text">MERN stack</span>, <span className="highlight-text">Flutter</span>, <span className="highlight-text">Firebase</span>, <span className="highlight-text">Rust backend development</span>, and system design.
            </p>
            <p className="about-text">
              I focus on building production-ready applications with strong <span className="highlight-text">architectural thinking</span>.
            </p>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
