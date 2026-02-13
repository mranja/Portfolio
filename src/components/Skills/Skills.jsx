import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "First-Class Flutter", level: 85 },
      { name: "Angular", level: 75 },
      { name: "Tailwind CSS", level: 95 },
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "Rust (Actix/Axum)", level: 70 },
      { name: "WebSockets", level: 80 },
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 75 },
      { name: "Firebase Firestore", level: 85 },
    ]
  },
  {
    category: "DevOps",
    skills: [
      { name: "Docker", level: 80 },
      { name: "GitHub Actions", level: 75 },
      { name: "NGINX", level: 65 },
      { name: "AWS / Render", level: 70 },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical Skills
        </motion.h2>

        <div className="skills-grid">
          {skillsData.map((category, index) => (
            <motion.div 
              key={index} 
              className="skill-category-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h3 className="skill-category-title">{category.category}</h3>
              <div className="skills-list">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div 
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
