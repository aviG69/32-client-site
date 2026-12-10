import { NavLink, Link } from "react-router-dom";
import { FaYoutube, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [socialVisible, setSocialVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Social Icons - Top Right */}
      <div 
        className={`page-corner-icons ${socialVisible ? 'visible' : ''}`}
        onMouseEnter={() => setSocialVisible(true)}
        onMouseLeave={() => setSocialVisible(false)}
      >
        <a href="https://www.youtube.com/channel/UCiVzwYNYKlM5aCNj7cLccfw" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <FaYoutube style={{ fontSize: '18px', color: '#FF0000' }} />
        </a>
        <a href="https://www.facebook.com/sharda-tutorial" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebook style={{ fontSize: '18px', color: '#1877F2' }} />
        </a>
        <a href="https://www.instagram.com/sharda_tutorial" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram style={{ fontSize: '18px', color: '#E4405F' }} />
        </a>
        <a href="https://www.twitter.com/sharda_tutorial" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <FaTwitter style={{ fontSize: '18px', color: '#1DA1F2' }} />
        </a>
      </div>

      {/* Main Navigation */}
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <div className="nav-left">
          <Link to="/" className="nav-logo" aria-label="Sharda Tutorial Home">
            <img src="/logo.jpg" alt="" className="nav-logo-img" />
            <span className="nav-logo-text">Sharda Tutorial</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="nav-links" role="menubar">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            role="menuitem"
            aria-current={({ isActive }) => isActive ? 'page' : undefined}
          >
            Home
          </NavLink>
          <NavLink 
            to="/batches" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            role="menuitem"
            aria-current={({ isActive }) => isActive ? 'page' : undefined}
          >
            Batches
          </NavLink>
          <NavLink 
            to="/apply" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            role="menuitem"
            aria-current={({ isActive }) => isActive ? 'page' : undefined}
          >
            Apply
          </NavLink>
          <NavLink 
            to="/alumni" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            role="menuitem"
            aria-current={({ isActive }) => isActive ? 'page' : undefined}
          >
            Alumni
          </NavLink>
        </div>
      </nav>
    </>
  );
}