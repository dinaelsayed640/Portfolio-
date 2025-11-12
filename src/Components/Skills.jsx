import { useEffect, useRef, useState } from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const skills = [
    { name: 'HTML5', level: 95, icon: '🌐' },
    { name: 'CSS3', level: 90, icon: '🎨' },
    { name: 'Bootstrap', level: 85, icon: '🅱️' },
    { name: 'JavaScript', level: 88, icon: '💛' },
    { name: 'React.js', level: 90, icon: '⚛️' }
  ];

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-name">{skill.name}</h3>
              <div className="skill-bar-container">
                <div
                  className={`skill-bar ${isVisible ? 'animate' : ''}`}
                  style={{ '--skill-level': `${skill.level}%` }}
                >
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
