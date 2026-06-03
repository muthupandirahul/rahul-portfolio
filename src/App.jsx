import { useState } from "react";
import "./App.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleNavClick = (sectionId) => {
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your message, ${formData.name}! I'll get back to you soon.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">Muthupandi</div>

          <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
            <button className="nav-link" onClick={() => handleNavClick("home")}>Home</button>
            <button className="nav-link" onClick={() => handleNavClick("about")}>About</button>
            <button className="nav-link" onClick={() => handleNavClick("skills")}>Skills</button>
            <button className="nav-link" onClick={() => handleNavClick("projects")}>Projects</button>
            <button className="nav-link" onClick={() => handleNavClick("education")}>Education</button>
            <button className="nav-link" onClick={() => handleNavClick("contact")}>Contact</button>
            <a href="#" className="resume-btn">Resume</a>
          </div>

          <button className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Muthupandi M</h1>
            <p className="hero-subtitle">M.Sc Computer Science Student</p>
            <p className="hero-description">
              Aspiring Full Stack Developer | React Developer | Future Professor
            </p>

            <div className="hero-buttons">
              <a href="#" className="btn btn-primary">Download Resume</a>
              <button className="btn btn-secondary" onClick={() => handleNavClick("contact")}>
                Contact Me
              </button>
            </div>
          </div>

          <div className="hero-image">
            <div className="profile-pic">MP</div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>

          <div className="about-content">
            <p className="about-text">
              I am a passionate M.Sc Computer Science student with a strong foundation
              in web development and software engineering. My journey in technology is
              driven by curiosity and a desire to create impactful digital solutions.
            </p>

            <p className="about-text">
              I am interested in building responsive, user-friendly web applications
              using modern technologies like React and Node.js. Beyond development,
              I aspire to share knowledge and contribute to the tech community as a professor.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <h3>Web Development</h3>
                <p>Crafting beautiful and functional web experiences.</p>
              </div>

              <div className="highlight-item">
                <h3>Full Stack Development</h3>
                <p>Building complete solutions from frontend to backend.</p>
              </div>

              <div className="highlight-item">
                <h3>Continuous Learning</h3>
                <p>Always exploring new technologies and best practices.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills</h2>

          <div className="skills-grid">
            <div className="skill-category">
              <h3 className="category-title">Frontend</h3>
              <div className="skill-cards">
                <div className="skill-card">HTML</div>
                <div className="skill-card">CSS</div>
                <div className="skill-card">JavaScript</div>
                <div className="skill-card">React</div>
              </div>
            </div>

            <div className="skill-category">
              <h3 className="category-title">Backend</h3>
              <div className="skill-cards">
                <div className="skill-card">Node.js</div>
                <div className="skill-card">Express.js</div>
              </div>
            </div>

            <div className="skill-category">
              <h3 className="category-title">Database</h3>
              <div className="skill-cards">
                <div className="skill-card">MongoDB</div>
                <div className="skill-card">MySQL</div>
              </div>
            </div>

            <div className="skill-category">
              <h3 className="category-title">Tools</h3>
              <div className="skill-cards">
                <div className="skill-card">Git</div>
                <div className="skill-card">GitHub</div>
                <div className="skill-card">VS Code</div>
                <div className="skill-card">Vercel</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Projects</h2>

          <div className="projects-grid">
            <div className="project-card">
              <h3>Hotel Demo Website</h3>
              <p className="project-description">
                Responsive hotel website developed using React and CSS.
              </p>
              <a
                href="https://hotel-demo-website-sandy.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Live Demo →
              </a>
            </div>

            <div className="project-card">
              <h3>Clinic Demo Website</h3>
              <p className="project-description">
                Modern healthcare website with responsive design.
              </p>
              <a
                href="https://clinic-demo-website-ten.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Live Demo →
              </a>
            </div>

            <div className="project-card coming-soon">
              <h3>Student Management System</h3>
              <p className="project-description">
                CRUD application using MERN Stack.
              </p>
              <div className="project-status">Coming Soon</div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="education-section">
        <div className="container">
          <h2 className="section-title">Education</h2>

          <div className="education-timeline">
            <div className="education-card">
              <div className="education-marker"></div>
              <div className="education-content">
                <h3>M.Sc Computer Science</h3>
                <p className="education-institution">The American College, Madurai</p>
                <p className="education-meta">Pursuing Excellence in Computer Science</p>
              </div>
            </div>

            <div className="education-card">
              <div className="education-marker"></div>
              <div className="education-content">
                <h3>B.Sc Computer Science</h3>
                <p className="education-institution">The American College, Madurai</p>
                <p className="education-meta">Foundation in Computer Science & Technology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>

              <div className="info-item">
                <p className="info-label">Email</p>
                <a href="mailto:muthurahul876@gmail.com">muthurahul876@gmail.com</a>
              </div>

              <div className="info-item">
                <p className="info-label">GitHub</p>
                <a
                  href="https://github.com/muthupandirahul"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/muthupandirahul
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleFormSubmit}>
              <h3>Send Me a Message</h3>

              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2026 Muthupandi M. All rights reserved.</p>
          <p>Building amazing web experiences one project at a time.</p>
        </div>
      </footer>
    </>
  );
}

export default App;