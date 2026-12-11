import { NavLink } from "react-router-dom";
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav ${isScrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      {/* Logo */}
      <div className="nav-left">
        <NavLink to="/" className="nav-logo" aria-label="Sharda Tutorial Home">
          <img src="/logo.jpg" alt="" className="nav-logo-img" />
          <span className="nav-logo-text">Sharda Tutorial</span>
        </NavLink>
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
  );
}