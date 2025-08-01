import React from 'react';
import './App.css';

const Header = () => {
  return (
    <header className="App-header">
      <div className="container">
        <div className="logo">Utumishi Tech Solutions Ltd</div>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <h1>Welcome to Utumishi Tech Solutions Ltd</h1>
        <p>Your Partner in Digital Transformation</p>
        <button className="cta-button">Get a Quote</button>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2>Our Services</h2>
        <div className="services-list">
          <div className="service-item">
            <h3>Web Development</h3>
            <p>Building modern, responsive, and scalable web applications.</p>
          </div>
          <div className="service-item">
            <h3>Mobile App Development</h3>
            <p>Creating innovative mobile experiences for iOS and Android.</p>
          </div>
          <div className="service-item">
            <h3>Cloud Solutions</h3>
            <p>Leveraging cloud technologies for business growth and efficiency.</p>
          </div>
          <div className="service-item">
            <h3>IT Consulting</h3>
            <p>Providing expert guidance for your IT strategy and infrastructure.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2>Our Projects</h2>
        <div className="projects-list">
          <div className="project-item">
            <h3>Project One</h3>
            <p>A brief description of Project One.</p>
          </div>
          <div className="project-item">
            <h3>Project Two</h3>
            <p>A brief description of Project Two.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2>Get in Touch</h2>
        <p>Contact us for inquiries and collaborations.</p>
        <div className="contact-info">
          <p>Email: info@utumishitech.com</p>
          <p>Phone: +123 456 7890</p>
          <p>Address: 123 Main Street, Anytown, USA</p>
        </div>
        {/* Placeholder for contact form */}
        <div className="contact-form">
          <h3>Send us a Message</h3>
          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="App-footer">
      <div className="container">
        <p>&copy; 2023 Utumishi Tech Solutions Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
