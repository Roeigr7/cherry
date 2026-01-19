import React, { useState } from 'react';
import './Navbar.css';
import cherrylogo from '../assets/cherrylogo.png'
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
        <ul className="navbar-menu">
          <li className="navbar-logo-container"><img className="navbar-logo" src={cherrylogo} alt="logo" /></li>
          <li><a href="#home">Home</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={toggleMobileMenu}>Home</a>
          <a href="#products" onClick={toggleMobileMenu}>Products</a>
          <a href="#about" onClick={toggleMobileMenu}>About</a>
          <a href="#contact" onClick={toggleMobileMenu}>Contact</a>
        </div>

        <button className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`} onClick={toggleMobileMenu}>
          <span/>
        </button>
    </nav>
  );
}

export default Navbar;
