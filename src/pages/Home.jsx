import { Link } from "react-router-dom";
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Home.css';

const programs = [
  {
    title: "Class 9 Foundation",
    subjects: ["Mathematics", "Science", "English", "Social Science"],
    description: "Building strong conceptual base for board exam preparation with focus on fundamentals.",
    features: ["NCERT + Competitive Prep", "Weekly Tests", "Doubt Sessions"]
  },
  {
    title: "Class 10 Board Excellence",
    subjects: ["Mathematics", "Science", "English", "Social Science"],
    description: "Comprehensive board exam preparation with pattern-based practice and time management.",
    features: ["Sample Papers & Mock Tests", "Previous Year Analysis", "Exam Strategy Sessions"]
  },
  {
    title: "Class 11 Science Stream",
    subjects: ["Physics", "Chemistry", "Mathematics/Biology"],
    description: "Transition from boards to competitive exams with deep conceptual understanding.",
    features: ["JEE/NEET Foundation", "Conceptual Problem Solving", "Lab & Practical Guidance"]
  },
  {
    title: "Class 12 Board + Competitive",
    subjects: ["Physics", "Chemistry", "Mathematics/Biology"],
    description: "Dual preparation for board exams and JEE/NEET with integrated curriculum.",
    features: ["Integrated Curriculum", "Advanced Problem Solving", "Rank Improvement Batches"]
  }
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Parent of Class 10 Student",
    text: "My daughter's confidence in Mathematics improved dramatically. The small batch size meant she never hesitated to ask doubts. She scored 96% in boards!",
    rating: 5
  },
  {
    name: "Rahul Verma",
    role: "Class 12 Science Student",
    text: "Sandeep Sir's Physics classes made complex concepts feel simple. The JEE foundation batch alongside board prep was exactly what I needed. Got 98 percentile in JEE Mains.",
    rating: 5
  },
  {
    name: "Anita Singh",
    role: "Parent of Class 9 Student",
    text: "The regular parent-teacher meetings keep us informed. My son actually enjoys studying now - the teachers make learning engaging. Best decision we made for his education.",
    rating: 5
  }
];

const whyChooseUs = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>,
    title: "Small Batch Guarantee",
    desc: "Maximum 15 students per batch ensures every child gets individual attention and doubt resolution."
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
    title: "Expert Faculty",
    desc: "15+ years of CBSE teaching experience with proven track record of 95%+ success rates."
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
    title: "Proven Results",
    desc: "Consistent board exam excellence and competitive exam selections year after year."
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    title: "Parent Partnership",
    desc: "Regular progress reports, PTMs, and open communication channels for complete transparency."
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>,
    title: "Comprehensive Study Material",
    desc: "Custom notes, worksheets, DPPs, and mock tests aligned with latest CBSE and competitive patterns."
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>,
    title: "Doubt Resolution System",
    desc: "Dedicated doubt sessions after every class + WhatsApp support for homework help."
  }
];

const achievements = [
  { number: "500+", label: "Students Taught" },
  { number: "95%", label: "Board Success Rate" },
  { number: "50+", label: "JEE/NEET Selections" },
  { number: "15+", label: "Years Experience" },
  { number: "100%", label: "Parent Satisfaction" },
  { number: "15", label: "Max Batch Size" }
];

const freeResources = [
  { title: "CBSE Sample Papers (Class 9-12)", desc: "Latest pattern papers with solutions for all subjects", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg> },
  { title: "NCERT Solutions & Notes", desc: "Chapter-wise detailed solutions for all classes", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg> },
  { title: "Weekly Practice Worksheets", desc: "Topic-wise DPPs for regular practice", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg> },
  { title: "Exam Strategy Guides", desc: "Time management & scoring tips for boards & competitive exams", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg> },
];

export default function Home() {
  // Hero section animations
  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 200, triggerOnce: true });
  
  // About section
  const [aboutRef] = useScrollAnimation({ triggerOnce: true });
  
  // Quote section
  const [quoteRef, quoteVisible] = useScrollAnimation({ triggerOnce: true });
  
  // Teachers section
  const [teachersRef] = useScrollAnimation({ triggerOnce: true });
  const [teachersContainerRef, teacherItemsVisible] = useStaggeredAnimation(2, { 
    staggerDelay: 150, 
    triggerOnce: true 
  });
  
  // Location section
  const [locationRef] = useScrollAnimation({ triggerOnce: true });
  
  // Social section
  const [socialRef, socialVisible] = useScrollAnimation({ triggerOnce: true });

  // Programs section
  const [programsRef] = useScrollAnimation({ triggerOnce: true });

  // Testimonials section
  const [testimonialsRef] = useScrollAnimation({ triggerOnce: true });

  // Why Choose Us section
  const [whyChooseRef] = useScrollAnimation({ triggerOnce: true });

  // Achievements section
  const [achievementsRef] = useScrollAnimation({ triggerOnce: true });

  // Resources section
  const [resourcesRef] = useScrollAnimation({ triggerOnce: true });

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
        className="about-section section"
        aria-labelledby="about-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">About Us</span>
            <h2 id="about-title" className="section-title">Building Strong Academic Foundations</h2>
          </div>
          
          <div 
            ref={aboutRef[0]}
            className={`about-content reveal stagger-children ${aboutRef[1] ? 'is-visible' : ''}`}
          >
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
        className="location-section section"
        aria-labelledby="location-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Find Us</span>
            <h2 id="location-title" className="section-title">Visit Our Center</h2>
          </div>
          
          <div 
            ref={locationRef[0]}
            className={`location-content reveal stagger-children ${locationRef[1] ? 'is-visible' : ''}`}
          >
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

      {/* PROGRAMS / COURSES SECTION */}
      <section 
        className="programs-section section"
        aria-labelledby="programs-title"
      >
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Our Programs</span>
            <h2 id="programs-title" className="section-title">Courses for Every Level</h2>
            <p className="section-subtitle">Structured programs aligned with CBSE curriculum and competitive exams</p>
          </div>
          
          <div 
            ref={programsRef[0]}
            className={`programs-grid reveal stagger-children ${programsRef[1] ? 'is-visible' : ''}`}
          >
            {programs.map((program, index) => (
              <article key={program.title} className="program-card">
                <div className="program-header">
                  <h3 className="program-title">{program.title}</h3>
                  <div className="program-subjects">
                    {program.subjects.map((subject, i) => (
                      <span key={subject} className="subject-tag">{subject}</span>
                    ))}
                  </div>
                </div>
                <p className="program-desc">{program.description}</p>
                <ul className="program-features">
                  {program.features.map((feature, i) => (
                    <li key={feature}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="check-icon">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          
          <div className="section-cta reveal">
            <Link to="/batches" className="btn btn-secondary btn-lg">
              View All Batches &amp; Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section section" aria-labelledby="testimonials-title">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Student Success</span>
            <h2 id="testimonials-title" className="section-title">What Our Students &amp; Parents Say</h2>
            <p className="section-subtitle">Real stories from families who trusted us with their education</p>
          </div>
          
          <div 
            ref={testimonialsRef[0]}
            className={`testimonials-grid reveal stagger-children ${testimonialsRef[1] ? 'is-visible' : ''}`}
          >
            {testimonials.map((testimonial, index) => (
              <article key={testimonial.name} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="star-icon">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <footer className="testimonial-author">
                  <div className="author-info">
                    <div className="author-avatar">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <span className="author-name">{testimonial.name}</span>
                      <span className="author-role">{testimonial.role}</span>
                    </div>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="why-choose-section section" aria-labelledby="why-choose-title">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Why Sharda Tutorial</span>
            <h2 id="why-choose-title" className="section-title">Why Parents &amp; Students Choose Us</h2>
            <p className="section-subtitle">Six reasons that make us the preferred choice for academic excellence</p>
          </div>
          
          <div 
            ref={whyChooseRef[0]}
            className={`why-choose-grid reveal stagger-children ${whyChooseRef[1] ? 'is-visible' : ''}`}
          >
            {whyChooseUs.map((item, index) => (
              <article key={item.title} className="why-choose-card">
                <div className="why-choose-icon">
                  {item.icon}
                </div>
                <h3 className="why-choose-title">{item.title}</h3>
                <p className="why-choose-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS / STATS SECTION */}
      <section className="achievements-section section" aria-labelledby="achievements-title">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Our Achievements</span>
            <h2 id="achievements-title" className="section-title">Numbers That Speak</h2>
            <p className="section-subtitle">A legacy of excellence built over 15+ years</p>
          </div>
          
          <div 
            ref={achievementsRef[0]}
            className={`achievements-grid reveal stagger-children ${achievementsRef[1] ? 'is-visible' : ''}`}
          >
            {achievements.map((stat, index) => (
              <div key={stat.label} className="achievement-card">
                <span className="achievement-number">{stat.number}</span>
                <span className="achievement-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE RESOURCES SECTION */}
      <section className="resources-section section" aria-labelledby="resources-title">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Free Resources</span>
            <h2 id="resources-title" className="section-title">Download Free Study Material</h2>
            <p className="section-subtitle">Quality resources to supplement your preparation</p>
          </div>
          
          <div 
            ref={resourcesRef[0]}
            className={`resources-grid reveal stagger-children ${resourcesRef[1] ? 'is-visible' : ''}`}
          >
            {freeResources.map((resource, index) => (
              <article key={resource.title} className="resource-card">
                <div className="resource-icon">
                  {resource.icon}
                </div>
                <h3 className="resource-title">{resource.title}</h3>
                <p className="resource-desc">{resource.desc}</p>
                <Link to="/apply" className="resource-link">
                  Get Access
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </article>
            ))}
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