import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              Hello! I'm Dina ElSayed, a 25 Years Old frontend developer passionate about
              creating elegant digital experiences.
            </p>
            <p>
              I graduated with a degree in <strong>Computer Science and Artificial Intelligence</strong>,
              which gave me a solid foundation in both theoretical concepts and practical applications.
              My journey in tech has been driven by curiosity and a love for solving complex problems
              through clean, efficient code.
            </p>
            <p>
              As a frontend developer, I specialize in building responsive, user-friendly interfaces
              using modern frameworks and technologies. I'm constantly learning and staying up-to-date
              with the latest trends in web development and design.
            </p>
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <div>
                  <h3>Education</h3>
                  <p>Computer Science & AI</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">💼</div>
                <div>
                  <h3>Role</h3>
                  <p>Frontend Developer</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🌟</div>
                <div>
                  <h3>Passion</h3>
                  <p>Building Beautiful UIs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
