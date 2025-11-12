import '../styles/Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">Dina El Sayed</h1>
          <p className="hero-tagline">
            Frontend Developer & Web Designer
          </p>
          <p className="hero-description">
            Crafting beautiful, responsive web experiences with modern technologies
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={scrollToContact}>
              Contact Me
            </button>
            <button className="btn-secondary" onClick={() => window.open('https://www.linkedin.com/in/dina-elsayed-635a42227/', '_blank')}>
              View LinkedIn
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-wrapper">
            <div className="avatar-glow"></div>
            <div className="avatar-container">
              <img src="/me.jpeg" alt="Dina Elsayed" className="avatar-image" />
            </div>
          </div>
        </div>

      </div>
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Hero;
