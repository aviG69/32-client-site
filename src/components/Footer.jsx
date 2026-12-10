import { Link } from "react-router-dom";
import { FaYoutube, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-content">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo.jpg" alt="" className="footer-logo-img" />
            <span className="footer-logo-text">Sharda Tutorial</span>
          </div>
          <p className="footer-tagline">
            Building strong academic foundations for students of Classes 9 to 12.
            Small batch sizes, dedicated attention, consistent results.
          </p>
        </div>

        {/* Quick Links */}
        <nav className="footer-column" aria-label="Quick links">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/batches">Batches</Link></li>
            <li><Link to="/apply">Apply Now</Link></li>
            <li><Link to="/alumni">Alumni</Link></li>
          </ul>
        </nav>

        {/* Classes */}
        <nav className="footer-column" aria-label="Classes">
          <h4>Classes</h4>
          <ul className="footer-links">
            <li><Link to="/batches">Class 9</Link></li>
            <li><Link to="/batches">Class 10</Link></li>
            <li><Link to="/batches">Class 11</Link></li>
            <li><Link to="/batches">Class 12</Link></li>
          </ul>
        </nav>

        {/* Connect */}
        <nav className="footer-column" aria-label="Connect">
          <h4>Connect</h4>
          <ul className="footer-links">
            <li>
              <a href="tel:+919876543210">+91 98765 43210</a>
            </li>
            <li>
              <a href="mailto:info@shardatutorial.com">info@shardatutorial.com</a>
            </li>
            <li>
              <address style={{ fontStyle: 'normal' }}>
                Bijwasan, New Delhi - 110061
              </address>
            </li>
          </ul>
          <div className="footer-social" style={{ marginTop: 'var(--space-4)' }}>
            <a href="https://www.youtube.com/channel/UCiVzwYNYKlM5aCNj7cLccfw" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <FaYoutube style={{ fontSize: '18px' }} />
            </a>
            <a href="https://www.facebook.com/sharda-tutorial" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebook style={{ fontSize: '18px' }} />
            </a>
            <a href="https://www.instagram.com/sharda_tutorial" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram style={{ fontSize: '18px' }} />
            </a>
            <a href="https://www.twitter.com/sharda_tutorial" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter style={{ fontSize: '18px' }} />
            </a>
          </div>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copyright">
          &copy; {currentYear} Sharda Tutorial. All rights reserved.
        </p>
        <nav className="footer-legal" aria-label="Legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}