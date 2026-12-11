import { Link } from "react-router-dom";
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Home.css';

export default function Home() {
  // Hero section animations
  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 200, triggerOnce: true });
  
  // About section
  const [aboutRef, aboutVisible] = useScrollAnimation({ triggerOnce: true });
  
  // Quote section
  const [quoteRef, quoteVisible] = useScrollAnimation({ triggerOnce: true });
  
  // Teachers section
  const [teachersRef, teachersVisible] = useScrollAnimation({ triggerOnce: true });
  const [teachersContainerRef, teacherItemsVisible] = useStaggeredAnimation(2, { 
    staggerDelay: 150, 
    triggerOnce: true 
  });
  
  // Location section
  const [locationRef, locationVisible] = useScrollAnimation({ triggerOnce: true });
  
  // Social section
  const [socialRef, socialVisible] = useScrollAnimation({ triggerOnce: true });

  return (
    <div className="page-wrapper">
      {/* HERO SECTION */}
      <section 
        ref={heroRef} 
        className={`hero-section ${heroVisible ? 'is-visible' : ''}`}
        aria-labelledby="hero-title"
      >
        <div className="container">
          <div 
            ref={heroContentRef} 
            className={`hero-content ${heroContentVisible ? 'is-visible' : ''}`}
          >
            <span className="hero-badge reveal stagger-children">Excellence in Education Since 2010</span>
            <h1 id="hero-title" className="hero-title reveal">
              Strong Foundation for <br />
              <span className="hero-highlight">Classes 9–12</span>
            </h1>
            <p className="hero-subtitle reveal">
              Small batch sizes. Dedicated attention. Consistent results.
            </p>
            <div className="hero-actions reveal">
              <Link to="/apply" className="btn btn-primary btn-lg">
                Apply Now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/batches" className="btn btn-secondary btn-lg">
                View Batches
              </Link>
            </div>
            
            {/* Trust indicators */}
            <div className="hero-stats reveal stagger-children">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Students Taught</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Personal Attention</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="hero-bg-elements" aria-hidden="true">
          <div className="bg-sphere sphere-1"></div>
          <div className="bg-sphere sphere-2"></div>
          <div className="bg-sphere sphere-3"></div>
        </div>
      </section>

      {/* QUOTE / TRUST LINE */}
      <section className="quote-section" aria-labelledby="quote-title">
        <div className="container">
          <div 
            ref={quoteRef}
            className={`quote-card ${quoteVisible ? 'is-visible' : ''}`}
          >
            <blockquote>
              <svg className="quote-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h1" />
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h1" />
              </svg>
              <p className="quote-text">
                "Success in exams is not luck — it's the result of consistent guidance and effort."
              </p>
              <footer className="quote-author">
                — Sharda Tutorial Philosophy
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section 
        ref={aboutRef} 
        className="about-section section"
        aria-labelledby="about-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">About Us</span>
            <h2 id="about-title" className="section-title">Building Strong Academic Foundations</h2>
          </div>
          
          <div className="about-content reveal stagger-children">
            <div className="about-text">
              <p className="lead">
                Sharda Tutorial, located in Bijwasan, New Delhi, focuses on building strong academic 
                foundations for students of Classes 9 to 12.
              </p>
              <p>
                With small batch sizes and dedicated attention to each student, we ensure conceptual 
                clarity and consistent performance improvement. Our experienced faculty members 
                simplify complex topics and help students retain concepts easily.
              </p>
              <p>
                We believe every student has unique potential. Our personalized approach identifies 
                individual learning styles and adapts teaching methods accordingly, ensuring no 
                student is left behind.
              </p>
            </div>
            
            <div className="about-features reveal stagger-children">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="feature-title">Small Batches</h3>
                <p className="feature-desc">Maximum 15 students per batch for personalized attention</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <h3 className="feature-title">Expert Faculty</h3>
                <p className="feature-desc">15+ years of teaching experience with proven results</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="feature-title">Proven Results</h3>
                <p className="feature-desc">95% success rate with consistent board exam excellence</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="feature-title">Parent Partnership</h3>
                <p className="feature-desc">Regular progress updates and parent-teacher communication</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEACHERS SECTION */}
      <section 
        ref={teachersRef} 
        className="teachers-section section"
        aria-labelledby="teachers-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Our Faculty</span>
            <h2 id="teachers-title" className="section-title">Meet Our Teachers</h2>
            <p className="section-subtitle">Experienced educators dedicated to your success</p>
          </div>
          
          <div 
            ref={teachersContainerRef}
            className={`teachers-grid ${teacherItemsVisible.size === 2 ? 'is-visible' : ''}`}
          >
            {/* Teacher 1: Sandeep Sir */}
            <article className={`teacher-card reveal ${teacherItemsVisible.has(0) ? 'is-visible' : ''}`}>
              <div className="teacher-image">
                <img src="/teachers/sandeep.jpg" alt="Sandeep Sir - Mathematics & Science" loading="lazy" />
                <div className="teacher-overlay">
                  <span className="teacher-specialty">Mathematics &amp; Science</span>
                </div>
              </div>
              <div className="teacher-info">
                <h3 className="teacher-name">Sandeep Sir</h3>
                <p className="teacher-subject">Mathematics &amp; Science</p>
                <p className="teacher-desc">
                  Focused on building strong concepts and problem-solving skills. 
                  15+ years of experience with CBSE curriculum.
                </p>
                <div className="teacher-highlights">
                  <span className="highlight">Concept Clarity</span>
                  <span className="highlight">Problem Solving</span>
                  <span className="highlight">CBSE Expert</span>
                </div>
              </div>
            </article>

            {/* Teacher 2: Sonu Sir */}
            <article className={`teacher-card reveal ${teacherItemsVisible.has(1) ? 'is-visible' : ''}`}>
              <div className="teacher-image">
                <img src="/teachers/sonu.jpg" alt="Sonu Sir - Social Science" loading="lazy" />
                <div className="teacher-overlay">
                  <span className="teacher-specialty">Social Science</span>
                </div>
              </div>
              <div className="teacher-info">
                <h3 className="teacher-name">Sonu Sir</h3>
                <p className="teacher-subject">Social Science (SST)</p>
                <p className="teacher-desc">
                  Simplifies complex topics and helps students retain concepts easily. 
                  Expert in History, Geography, and Civics.
                </p>
                <div className="teacher-highlights">
                  <span className="highlight">Simplified Learning</span>
                  <span className="highlight">Memory Techniques</span>
                  <span className="highlight">SST Specialist</span>
                </div>
              </div>
            </article>
          </div>
          
          <div className="section-cta reveal">
            <Link to="/apply" className="btn btn-primary btn-lg">
              Join Our Classes
            </Link>
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section 
        ref={locationRef} 
        className="location-section section"
        aria-labelledby="location-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Find Us</span>
            <h2 id="location-title" className="section-title">Visit Our Center</h2>
          </div>
          
          <div className="location-content reveal stagger-children">
            <div className="location-map">
              <iframe
                title="Sharda Tutorial Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56083.064041450314!2d76.9786063216797!3d28.5339631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1bf279798b7b%3A0xaafaa438a8ce6e76!2sSharda%20Tutorial!5e0!3m2!1sen!2sin!4v1775760324307!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
            
            <div className="location-details">
              <div className="location-card">
                <div className="location-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h3>Our Address</h3>
                <address>
                  Sharda Tutorial<br />
                  Bijwasan, New Delhi - 110061
                </address>
              </div>
              
              <div className="location-card">
                <div className="location-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <h3>Contact Us</h3>
                <div className="contact-links">
                  <a href="tel:+919876543210">+91 98765 43210</a>
                  <a href="mailto:info@shardatutorial.com">info@shardatutorial.com</a>
                </div>
              </div>
              
              <div className="location-card">
                <div className="location-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3>Center Hours</h3>
                <div className="hours">
                  <div><span>Mon - Sat:</span> 2:00 PM - 7:30 PM</div>
                  <div><span>Sunday:</span> Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF / CTA SECTION */}
      <section 
        ref={socialRef} 
        className="cta-section section"
        aria-labelledby="cta-title"
      >
        <div className="container">
          <div className={`cta-card ${socialVisible ? 'is-visible' : ''}`}>
            <div className="cta-content reveal stagger-children">
              <span className="section-badge">Ready to Excel?</span>
              <h2 id="cta-title" className="cta-title">Join Thousands of Successful Students</h2>
              <p className="cta-desc">
                Limited seats available. Enroll now to secure your spot in our upcoming batches.
              </p>
              <div className="cta-actions">
                <Link to="/apply" className="btn btn-primary btn-lg">
                  Apply Now
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link to="/batches" className="btn btn-outline btn-lg">
                  View Batches
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}