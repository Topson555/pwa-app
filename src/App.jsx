import React from 'react'
import './App.css'

const App = () => {
  return (
    <div className="farming-app">
      <Header />
      <Hero />
      <About />
      <Curriculum />
      <Benefits />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

const Header = () => (
  <header className="header">
    <nav className="nav">
      <div className="logo">TopsonTechHarvest Academy</div>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#curriculum">Curriculum</a></li>
        <li><a href="#benefits">Benefits</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>
)

const Hero = () => (
  <section id="hero" className="hero">
    <div className="hero-content">
      <div className="hero-text">
        <h1>Master Sustainable Farming</h1>
        <h2>Learn from Experts, Grow Your Future</h2>
        <p>Join our comprehensive farming education program and discover the secrets of successful, sustainable agriculture. From soil to harvest, we'll guide you every step of the way.</p>
        <div className="hero-buttons">
          <a href="#cta" className="btn btn-primary">Enroll Now</a>
          <a href="#curriculum" className="btn btn-secondary">Learn More</a>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-placeholder">
          <span>🌱</span>
        </div>
      </div>
    </div>
  </section>
)

const About = () => (
  <section id="about" className="about">
    <div className="container">
      <h2>About TopsonTechHarvest Academy</h2>
      <div className="about-content">
        <div className="about-text">
          <p>TopsonTechHarvest Academy is dedicated to empowering individuals with the knowledge and skills needed to practice sustainable farming. Our expert instructors bring decades of real-world experience to create a learning environment that combines theory with hands-on practice.</p>
          <p>Whether you're a complete beginner or looking to expand your farming expertise, our comprehensive program covers everything from basic crop cultivation to advanced sustainable techniques.</p>
        </div>
        <div className="about-stats">
          <div className="stat">
            <h3>500+</h3>
            <p>Students Trained</p>
          </div>
          <div className="stat">
            <h3>95%</h3>
            <p>Success Rate</p>
          </div>
          <div className="stat">
            <h3>3</h3>
            <p>Months Program</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const Curriculum = () => (
  <section id="curriculum" className="curriculum">
    <div className="container">
      <h2>What You'll Learn</h2>
      <div className="curriculum-grid">
        <CurriculumItem
          icon="🌱"
          title="Soil Science & Preparation"
          description="Master soil testing, amendment techniques, and optimal soil preparation for maximum crop yield."
        />
        <CurriculumItem
          icon="🌿"
          title="Crop Selection & Planning"
          description="Learn to choose the right crops for your climate and soil conditions, and create effective planting schedules."
        />
        <CurriculumItem
          icon="💧"
          title="Irrigation Systems"
          description="Discover efficient watering techniques and sustainable irrigation methods to conserve water resources."
        />
        <CurriculumItem
          icon="🐛"
          title="Pest & Disease Management"
          description="Natural and organic methods to protect your crops from pests and diseases without harmful chemicals."
        />
        <CurriculumItem
          icon="🌾"
          title="Harvesting & Post-Harvest"
          description="Proper harvesting techniques and post-harvest handling to maximize quality and shelf life."
        />
        <CurriculumItem
          icon="♻️"
          title="Sustainable Practices"
          description="Eco-friendly farming methods that promote biodiversity and long-term soil health."
        />
      </div>
    </div>
  </section>
)

const CurriculumItem = ({ icon, title, description }) => (
  <div className="curriculum-item">
    <div className="item-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
)

const Benefits = () => (
  <section id="benefits" className="benefits">
    <div className="container">
      <h2>Why Choose Our Program?</h2>
      <div className="benefits-grid">
        <div className="benefit-card">
          <h3>Expert Instruction</h3>
          <p>Learn from experienced farmers and agricultural specialists with years of practical knowledge.</p>
        </div>
        <div className="benefit-card">
          <h3>Hands-On Learning</h3>
          <p>Apply what you learn in our demonstration farm and greenhouse facilities.</p>
        </div>
        <div className="benefit-card">
          <h3>Sustainable Focus</h3>
          <p>Master eco-friendly farming techniques that benefit both you and the environment.</p>
        </div>
        <div className="benefit-card">
          <h3>Community Support</h3>
          <p>Join a network of like-minded individuals passionate about sustainable agriculture.</p>
        </div>
        <div className="benefit-card">
          <h3>Practical Skills</h3>
          <p>Gain real-world skills that you can immediately apply to your own farming endeavors.</p>
        </div>
        <div className="benefit-card">
          <h3>Certification</h3>
          <p>Receive a recognized certificate upon completion to showcase your expertise.</p>
        </div>
      </div>
    </div>
  </section>
)

const Testimonials = () => (
  <section className="testimonials">
    <div className="container">
      <h2>Success Stories</h2>
      <div className="testimonials-grid">
        <div className="testimonial">
          <p>"This program completely transformed my approach to farming. The sustainable techniques I learned have increased my yields while reducing costs."</p>
          <div className="testimonial-author">
            <strong>Sarah Johnson</strong>
            <span>Organic Farmer</span>
          </div>
        </div>
        <div className="testimonial">
          <p>"The hands-on experience was invaluable. I went from knowing nothing about farming to successfully managing my own small farm."</p>
          <div className="testimonial-author">
            <strong>Mike Chen</strong>
            <span>Program Graduate</span>
          </div>
        </div>
        <div className="testimonial">
          <p>"The instructors are incredibly knowledgeable and passionate. This program gave me the confidence to pursue farming as a career."</p>
          <div className="testimonial-author">
            <strong>Emma Rodriguez</strong>
            <span>Aspiring Farmer</span>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const CTA = () => (
  <section id="cta" className="cta">
    <div className="container">
      <h2>Ready to Start Your Farming Journey?</h2>
      <p>Join thousands of successful farmers who have transformed their lives through our program.</p>
      <div className="cta-buttons">
        <a href="#" className="btn btn-primary large">Enroll Today</a>
        <a href="#" className="btn btn-secondary large">Download Brochure</a>
      </div>
    </div>
  </section>
)

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>TopsonTechHarvest Academy</h3>
          <p>Empowering sustainable farming education for a greener future.</p>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: info@TopsonTechHarvestacademy.com</p>
          <p>Phone: (555) 123-FARM</p>
          <p>Address: 123 Farm Road, Rural Valley, ST 12345</p>
        </div>
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#" className="social-link">Facebook</a>
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">YouTube</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 TopsonTechHarvest Academy. All rights reserved.</p>
      </div>
    </div>
  </footer>
)

export default App