import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Download, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="contact-wrapper glass-card"
        >
          <div className="contact-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="contact-description">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="contact-actions">
            <a href="mailto:ranjan.m@example.com" className="btn btn-primary contact-btn">
              <Mail size={20} /> Say Hello
            </a>
            <a href="/resume.pdf" download className="btn btn-secondary contact-btn">
              <Download size={20} /> Download Resume
            </a>
          </div>

          <div className="contact-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <Linkedin size={24} />
            </a>
          </div>
        </motion.div>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Ranjan M. Built with React & Flutter Spirit.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
