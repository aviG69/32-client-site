import React from "react";
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Alumni.css';

const alumniData = [
  {
    name: "Purnima",
    image: "/alumni/purnima.jpg",
    exam: "CBSE BOARD RESULT 2025",
    class: "Class X",
    results: [
      { subject: "Maths", marks: "88.00" },
      { subject: "Science", marks: "86.00" },
      { subject: "SST", marks: "88.00" },
    ],
  },
  {
    name: "Sakshi",
    image: "/alumni/sakshi.jpg",
    exam: "CBSE BOARD RESULT 2025",
    class: "Class X",
    results: [
      { subject: "Maths", marks: "97.00" },
      { subject: "Science", marks: "83.00" },
      { subject: "SST", marks: "89.00" },
    ],
  },
  {
    name: "Vaishali",
    image: "/alumni/vaishali.jpg",
    exam: "CBSE BOARD RESULT 2025",
    class: "Class X",
    results: [
      { subject: "Maths", marks: "91.00" },
      { subject: "Science", marks: "89.00" },
      { subject: "SST", marks: "92.00" },
    ],
  },
  {
    name: "Yashika",
    image: "/alumni/yashika.jpg",
    exam: "CBSE BOARD RESULT 2025",
    class: "Class X",
    results: [
      { subject: "Maths", marks: "80.00" },
      { subject: "English", marks: "94.00" },
      { subject: "SST", marks: "85.00" },
    ],
  },
  {
    name: "Yogya",
    image: "/alumni/yogya.jpg",
    exam: "CBSE BOARD RESULT 2025",
    class: "Class X",
    results: [
      { subject: "Maths", marks: "81.00" },
      { subject: "Science", marks: "84.00" },
      { subject: "SST", marks: "93.00" },
    ],
  },
];

const AlumniCard = ({ alumni, index, isVisible }) => {
  return (
    <article 
      className={`alumni-card reveal ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="alumni-left">
        <div className="alumni-image-wrapper">
          <img src={alumni.image} alt={alumni.name} loading="lazy" />
          <div className="alumni-image-overlay">
            <span className="alumni-class">{alumni.class}</span>
          </div>
        </div>
        <h2 className="alumni-name">{alumni.name}</h2>
      </div>

      <div className="alumni-right">
        <h3 className="alumni-exam">{alumni.exam}</h3>
        
        <div className="alumni-results">
          {alumni.results.map((item, resultIndex) => (
            <div key={resultIndex} className="result-row reveal" style={{ transitionDelay: `${resultIndex * 80}ms` }}>
              <span className="subject">{item.subject}</span>
              <span className="marks">{item.marks}%</span>
            </div>
          ))}
        </div>
        
        <div className="alumni-average">
          <span className="average-label">Average</span>
          <span className="average-value">
            {(alumni.results.reduce((sum, r) => sum + parseFloat(r.marks), 0) / alumni.results.length).toFixed(1)}%
          </span>
        </div>
      </div>
    </article>
  );
};

const Alumni = () => {
  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 150, triggerOnce: true });
  
  const [gridRef, gridVisible] = useScrollAnimation({ triggerOnce: true });
  const [gridContainerRef, cardItemsVisible] = useStaggeredAnimation(alumniData.length, { 
    staggerDelay: 120, 
    triggerOnce: true 
  });

  const [ctaRef, ctaVisible] = useScrollAnimation({ triggerOnce: true });

  return (
    <div className="page-wrapper">
      {/* HERO */}
      <section 
        ref={heroRef} 
        className={`alumni-hero ${heroVisible ? 'is-visible' : ''}`}
        aria-labelledby="alumni-hero-title"
      >
        <div className="container">
          <div 
            ref={heroContentRef} 
            className={`hero-content ${heroContentVisible ? 'is-visible' : ''}`}
          >
            <span className="hero-badge reveal">Our Achievers</span>
            <h1 id="alumni-hero-title" className="hero-title reveal">
              Proud <br />
              <span className="hero-highlight">Alumni</span>
            </h1>
            <p className="hero-subtitle reveal">
              Celebrating the outstanding achievements of our students. 
              Their success is our greatest reward.
            </p>
            
            {/* Stats */}
            <div className="hero-stats reveal stagger-children">
              <div className="stat">
                <span className="stat-number">95%+</span>
                <span className="stat-label">Average Score</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">90%+ Scorers</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Pass Rate</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-bg" aria-hidden="true">
          <div className="bg-gradient"></div>
        </div>
      </section>

      {/* ALUMNI GRID */}
      <section 
        ref={gridRef} 
        className={`alumni-section section ${gridVisible ? 'is-visible' : ''}`}
        aria-labelledby="alumni-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Class X Toppers</span>
            <h2 id="alumni-title" className="section-title">Recent Achievements</h2>
            <p className="section-subtitle">CBSE Board Results 2025</p>
          </div>
          
          <div 
            ref={gridContainerRef}
            className={`alumni-grid ${cardItemsVisible.size === alumniData.length ? 'is-visible' : ''}`}
          >
            {alumniData.map((alumni, index) => (
              <AlumniCard 
                key={index} 
                alumni={alumni} 
                index={index}
                isVisible={cardItemsVisible.has(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* LEGACY SECTION */}
      <section className="legacy-section section" aria-labelledby="legacy-title">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Legacy</span>
            <h2 id="legacy-title" className="section-title">Years of Consistent Excellence</h2>
          </div>
          
          <div className="legacy-grid reveal stagger-children">
            <div className="legacy-card">
              <div className="legacy-year">2024</div>
              <div className="legacy-content">
                <h3>Highest Score: 98.2%</h3>
                <p>3 students scored above 95% in Class X boards</p>
              </div>
            </div>
            <div className="legacy-card">
              <div className="legacy-year">2023</div>
              <div className="legacy-content">
                <h3>Highest Score: 97.8%</h3>
                <p>5 students scored above 95% in Class X boards</p>
              </div>
            </div>
            <div className="legacy-card">
              <div className="legacy-year">2022</div>
              <div className="legacy-content">
                <h3>Highest Score: 97.4%</h3>
                <p>2 students scored above 95% in Class X boards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section 
        ref={ctaRef} 
        className={`cta-section section ${ctaVisible ? 'is-visible' : ''}`}
        aria-labelledby="cta-title"
      >
        <div className="container">
          <div className="cta-card">
            <div className="cta-content reveal stagger-children">
              <span className="section-badge">Your Turn to Shine</span>
              <h2 id="cta-title" className="cta-title">Be Our Next Success Story</h2>
              <p className="cta-desc">
                Join the legacy of excellence. Limited seats available for the upcoming academic year.
              </p>
              <a href="/apply" className="btn btn-primary btn-lg">
                Apply Now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Alumni;