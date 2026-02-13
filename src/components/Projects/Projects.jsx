import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import TiltCard from '../ui/TiltCard';
import './Projects.css';

const projects = [
  {
    title: "Real-Time Collaborative Whiteboard",
    description: "A scalable multi-user whiteboard application built with Angular and Rust backend using WebSockets. Supports live cursors, shapes, sticky notes, conflict resolution, and version history. Designed for seamless real-time collaboration.",
    tech: ["Angular", "Rust", "WebSockets", "Conflict Resolution", "Canvas API"],
    links: { demo: "#", code: "#" }
  },
  {
    title: "Smart Shared Spaces App",
    description: "A real-time space availability tracking app built with Flutter and Firebase. Includes live occupancy updates, authentication, role-based access control, and real-time Firestore listeners for instant status reflection.",
    tech: ["Flutter", "Firebase", "Firestore", "Authentication", "State Management"],
    links: { demo: "#", code: "#" }
  },
  {
    title: "AI-Powered GST & Expense Manager",
    description: "A full-stack MERN application with intelligent expense categorization, GST calculation, financial analytics dashboard, and Dockerized deployment. Features automated tax reports and spending insights.",
    tech: ["MERN Stack", "Docker", "Chart.js", "JWT Auth", "MongoDB Aggregations"],
    links: { demo: "#", code: "#" }
  },
  {
    title: "Uber-Style Ride Matching System",
    description: "A backend-focused system design project implementing real-time ride matching, geolocation tracking, and dynamic pricing engine using Go/Rust and Redis for geospatial data.",
    tech: ["System Design", "Backend Lab", "Geolocation", "Dynamic Pricing", "Redis"],
    links: { demo: "#", code: "#" }
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <TiltCard className="project-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.links.demo} className="project-link" aria-label="View Demo">
                      <ExternalLink size={20} /> Live Demo
                    </a>
                    <a href={project.links.code} className="project-link" aria-label="View Code">
                      <Github size={20} /> Source Code
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
