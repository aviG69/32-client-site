import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Batches.css';
import './Batches.css';

export default function Batches() {
  const batches = [
    { grade: 9, batchName: "Batch A", time: "3:00 PM - 4:30 PM", capacity: "54 students", subject: "All Subjects" },
    { grade: 9, batchName: "Batch B", time: "5:45 PM - 7:15 PM", capacity: "49 students", subject: "All Subjects" },
    { grade: 10, batchName: "Batch A", time: "3:30 PM - 5:00 PM", capacity: "51 students", subject: "All Subjects" },
    { grade: 10, batchName: "Batch B", time: "5:15 PM - 6:45 PM", capacity: "55 students", subject: "All Subjects" },
    { grade: 11, batchName: "Batch A", time: "2:00 PM - 3:30 PM", capacity: "53 students", subject: "Science/Commerce" },
    { grade: 11, batchName: "Batch B", time: "4:00 PM - 5:30 PM", capacity: "48 students", subject: "Science/Commerce" },
    { grade: 12, batchName: "Batch A", time: "2:30 PM - 4:00 PM", capacity: "50 students", subject: "Science/Commerce" },
    { grade: 12, batchName: "Batch B", time: "5:00 PM - 6:30 PM", capacity: "40 students", subject: "Science/Commerce" },
  ];

  // Group by grade
  const groupedBatches = batches.reduce((acc, batch) => {
    if (!acc[batch.grade]) acc[batch.grade] = [];
    acc[batch.grade].push(batch);
    return acc;
  }, {});

  const grades = Object.keys(groupedBatches).map(Number).sort((a, b) => a - b);

  // Animations
  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 150, triggerOnce: true });
  
  const [sectionsRef, sectionsVisible] = useScrollAnimation({ triggerOnce: true });
  const [sectionsContainerRef, sectionItemsVisible] = useStaggeredAnimation(grades.length, { 
    staggerDelay: 100, 
    triggerOnce: true 
  });

  const [ctaRef, ctaVisible] = useScrollAnimation({ triggerOnce: true });

  return (
    <div className="page-wrapper">
      {/* HERO */}
      <section 
        ref={heroRef} 
        className={`batches-hero ${heroVisible ? 'is-visible' : ''}`}
        aria-labelledby="batches-hero-title"
      >
        <div className="container">
          <div 
            ref={heroContentRef} 
            className={`hero-content ${heroContentVisible ? 'is-visible' : ''}`}
          >
            <span className="hero-badge reveal">Our Batches</span>
            <h1 id="batches-hero-title" className="hero-title reveal">
              Organized Batches for <br />
              <span className="hero-highlight">Every Grade</span>
            </h1>
            <p className="hero-subtitle reveal">
              Explore our carefully organized batches for different grade levels. 
              Each batch is designed to provide focused attention and optimal learning outcomes.
            </p>
          </div>
        </div>
        
        <div className="hero-bg" aria-hidden="true">
          <div className="bg-gradient"></div>
        </div>
      </section>

      {/* BATCHES BY GRADE */}
      <section 
        ref={sectionsRef} 
        className={`batches-section section ${sectionsVisible ? 'is-visible' : ''}`}
        aria-labelledby="batches-title"
      >
        <div className="container">
          <div 
            ref={sectionsContainerRef}
            className="grades-container"
          >
            {grades.map((grade, gradeIndex) => (
              <article 
                key={grade}
                className={`grade-section reveal ${sectionItemsVisible.has(gradeIndex) ? 'is-visible' : ''}`}
                aria-labelledby={`grade-${grade}-title`}
              >
                <header className="grade-header">
                  <div className="grade-badge">
                    <span className="grade-number">Class {grade}</span>
                    <span className="batch-count">{groupedBatches[grade].length} Batch{groupedBatches[grade].length > 1 ? 'es' : ''}</span>
                  </div>
                  <h2 id={`grade-${grade}-title`} className="grade-title">
                    {grade === 9 || grade === 10 ? 'Foundation' : grade === 11 ? 'Senior Secondary' : 'Board Excellence'}
                  </h2>
                </header>

                <div className="batches-grid">
                  {groupedBatches[grade].map((batch, batchIndex) => (
                    <div 
                      key={`${grade}-${batch.batchName}`}
                      className={`batch-card reveal stagger-item-${batchIndex % 4}`}
                    >
                      <div className="batch-header">
                        <h3 className="batch-name">{batch.batchName}</h3>
                        <span className="batch-subject">{batch.subject}</span>
                      </div>
                      
                      <div className="batch-details">
                        <div className="batch-detail">
                          <svg className="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          <span>{batch.time}</span>
                        </div>
                        <div className="batch-detail">
                          <svg className="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                          </svg>
                          <span>{batch.capacity}</span>
                        </div>
                      </div>

                      <div className="batch-features">
                        <span className="feature">Small batch size</span>
                        <span className="feature">Personal attention</span>
                        <span className="feature">Weekly tests</span>
                      </div>

                      <a href="/apply" className="batch-cta btn btn-primary">
                        Apply Now
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="features-section section" aria-labelledby="features-title">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">Why Choose Us</span>
            <h2 id="features-title" className="section-title">Designed for Student Success</h2>
          </div>
          
          <div className="features-grid reveal stagger-children">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="feature-title">Small Batches</h3>
              <p className="feature-desc">Maximum 15 students per batch ensuring personalized attention</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <h3 className="feature-title">Structured Curriculum</h3>
              <p className="feature-desc">CBSE-aligned syllabus with weekly progress tracking</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="feature-title">Regular Assessments</h3>
              <p className="feature-desc">Weekly tests, monthly reviews, and mock board exams</p>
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
              <h3 className="feature-title">Parent Updates</h3>
              <p className="feature-desc">Monthly progress reports and parent-teacher meetings</p>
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
              <span className="section-badge">Ready to Join?</span>
              <h2 id="cta-title" className="cta-title">Secure Your Spot Today</h2>
              <p className="cta-desc">
                Limited seats available in each batch. Apply now to reserve your place.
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
}