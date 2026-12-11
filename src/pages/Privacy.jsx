import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Privacy.css';

export default function Privacy() {
  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 150, triggerOnce: true });
  const [contentRef, contentVisible] = useScrollAnimation({ delay: 300, triggerOnce: true });

  return (
    <div className="page-wrapper">
      {/* HERO */}
      <section
        ref={heroRef}
        className={`policy-hero ${heroVisible ? 'is-visible' : ''}`}
        aria-labelledby="privacy-hero-title"
      >
        <div className="container">
          <div
            ref={heroContentRef}
            className={`hero-content ${heroContentVisible ? 'is-visible' : ''}`}
          >
            <span className="hero-badge reveal">Privacy Policy</span>
            <h1 id="privacy-hero-title" className="hero-title reveal">
              Your Privacy <br />
              <span className="hero-highlight">Matters</span>
            </h1>
            <p className="hero-subtitle reveal">
              We are committed to protecting your personal information and being transparent about how we handle it.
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
            <h2 id="policy-content-title" className="policy-title">Privacy Policy</h2>
            <p className="policy-date">Last updated: December 2024</p>

            <div className="policy-section-block">
              <h3>1. Information We Collect</h3>
              <p>We collect information you provide directly to us when you fill out our application form, contact us, or interact with our website. This may include:</p>
              <ul>
                <li>Full name</li>
                <li>Phone numbers (student and parent)</li>
                <li>Email address</li>
                <li>Class level and subject interest</li>
                <li>Any additional messages you provide</li>
              </ul>
            </div>

            <div className="policy-section-block">
              <h3>2. How We Use Your Information</h3>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Process your application and contact you about batches</li>
                <li>Respond to your inquiries</li>
                <li>Send you updates about our programs (with your consent)</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            <div className="policy-section-block">
              <h3>3. Information Sharing</h3>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only:</p>
              <ul>
                <li>With your explicit consent</li>
                <li>To comply with legal requirements</li>
                <li>To protect our rights and safety</li>
              </ul>
            </div>

            <div className="policy-section-block">
              <h3>4. Data Security</h3>
              <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
            </div>

            <div className="policy-section-block">
              <h3>5. Your Rights</h3>
              <p>You have the right to:</p>
              <ul>
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Request data portability</li>
              </ul>
              <p>To exercise these rights, contact us at <a href="mailto:info@shardatutorial.com">info@shardatutorial.com</a>.</p>
            </div>

            <div className="policy-section-block">
              <h3>6. Cookies</h3>
              <p>Our website may use cookies to enhance your experience. You can control cookie preferences through your browser settings.</p>
            </div>

            <div className="policy-section-block">
              <h3>7. Third-Party Links</h3>
              <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites.</p>
            </div>

            <div className="policy-section-block">
              <h3>8. Changes to This Policy</h3>
              <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>
            </div>

            <div className="policy-section-block">
              <h3>9. Contact Us</h3>
              <p>If you have any questions about this Privacy Policy, please contact us:</p>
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