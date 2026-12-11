import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Terms.css';

export default function Terms() {
  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 150, triggerOnce: true });
  const [contentRef, contentVisible] = useScrollAnimation({ delay: 300, triggerOnce: true });

  return (
    <div className="page-wrapper">
      {/* HERO */}
      <section
        ref={heroRef}
        className={`policy-hero ${heroVisible ? 'is-visible' : ''}`}
        aria-labelledby="terms-hero-title"
      >
        <div className="container">
          <div
            ref={heroContentRef}
            className={`hero-content ${heroContentVisible ? 'is-visible' : ''}`}
          >
            <span className="hero-badge reveal">Terms of Service</span>
            <h1 id="terms-hero-title" className="hero-title reveal">
              Terms of <br />
              <span className="hero-highlight">Service</span>
            </h1>
            <p className="hero-subtitle reveal">
              Please read these terms carefully before using our services.
            </p>
          </div>
        </div>
        <div className="hero-bg" aria-hidden="true">
          <div className="bg-gradient"></div>
        </div>
      </section>

      {/* CONTENT */}
      <section
        ref={contentRef}
        className={`policy-section section ${contentVisible ? 'is-visible' : ''}`}
        aria-labelledby="policy-content-title"
      >
        <div className="container">
          <div className="policy-content reveal">
            <h2 id="policy-content-title" className="policy-title">Terms of Service</h2>
            <p className="policy-date">Last updated: December 2024</p>

            <div className="policy-section-block">
              <h3>1. Acceptance of Terms</h3>
              <p>By accessing and using Sharda Tutorial's website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use our services.</p>
            </div>

            <div className="policy-section-block">
              <h3>2. Services Description</h3>
              <p>Sharda Tutorial provides academic coaching services for students of Classes 9 to 12, including classroom coaching, study materials, assessments, and progress tracking. Services are provided at our physical center in Bijwasan, New Delhi.</p>
            </div>

            <div className="policy-section-block">
              <h3>3. Admission and Enrollment</h3>
              <ul>
                <li>Admission is subject to availability and eligibility criteria</li>
                <li>Application submission does not guarantee enrollment</li>
                <li>Batch allocation is at the discretion of Sharda Tutorial</li>
                <li>Fees are payable as per the schedule provided at the time of admission</li>
              </ul>
            </div>

            <div className="policy-section-block">
              <h3>4. Fee Policy</h3>
              <ul>
                <li>Fees once paid are non-refundable except as required by applicable law</li>
                <li>Fee structure is subject to change with prior notice</li>
                <li>Late payments may incur additional charges</li>
                <li>Fee receipts will be provided for all payments</li>
              </ul>
            </div>

            <div className="policy-section-block">
              <h3>5. Attendance and Conduct</h3>
              <ul>
                <li>Regular attendance is expected for optimal learning outcomes</li>
                <li>Students must maintain discipline and respect towards faculty and peers</li>
                <li>Disruptive behavior may result in suspension or termination of enrollment</li>
                <li>Mobile phones must be switched off or kept silent during classes</li>
              </ul>
            </div>

            <div className="policy-section-block">
              <h3>6. Intellectual Property</h3>
              <p>All study materials, notes, test papers, and content provided by Sharda Tutorial are protected by copyright and are for the personal use of enrolled students only. Reproduction, distribution, or sharing without written permission is prohibited.</p>
            </div>

            <div className="policy-section-block">
              <h3>7. Limitation of Liability</h3>
              <p>Sharda Tutorial shall not be liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use our services. Our total liability shall not exceed the fees paid by you in the preceding 12 months.</p>
            </div>

            <div className="policy-section-block">
              <h3>8. Modifications to Services</h3>
              <p>We reserve the right to modify, suspend, or discontinue any service at any time with reasonable notice. We may also modify these terms at any time by posting updated terms on this page.</p>
            </div>

            <div className="policy-section-block">
              <h3>9. Governing Law</h3>
              <p>These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in New Delhi.</p>
            </div>

            <div className="policy-section-block">
              <h3>10. Contact Us</h3>
              <p>If you have any questions about these Terms of Service, please contact us:</p>
              <address className="policy-contact">
                Sharda Tutorial<br />
                Bijwasan, New Delhi - 110061<br />
                Phone: +91 98765 43210<br />
                Email: <a href="mailto:info@shardatutorial.com">info@shardatutorial.com</a>
              </address>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}