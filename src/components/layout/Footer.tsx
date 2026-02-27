'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from 'primereact/button';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid footer-content">
          <div className="col-12 col-md-4">
            <div className="footer-brand">
              <h3>Bhutan Himalayan Travels</h3>
              <p>Experience the magic of Bhutan, the Land of the Thunder Dragon. We specialize in crafting unforgettable journeys through this Himalayan kingdom.</p>
              <div className="social-icons">
                <a href="#" className="social-icon" aria-label="Facebook">
                  <i className="pi pi-facebook"></i>
                </a>
                <a href="#" className="social-icon" aria-label="Instagram">
                  <i className="pi pi-instagram"></i>
                </a>
                <a href="#" className="social-icon" aria-label="Twitter">
                  <i className="pi pi-twitter"></i>
                </a>
                <a href="#" className="social-icon" aria-label="YouTube">
                  <i className="pi pi-youtube"></i>
                </a>
              </div>
            </div>
          </div>
          
          <div className="col-12 col-md-4">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/tours">Tour Packages</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/tours/7-days-cultural-tour">Cultural Tour</Link></li>
              <li><Link href="/tours/himalayan-trekking">Trekking</Link></li>
              <li><Link href="/tours/bhutan-festival-experience">Festivals</Link></li>
            </ul>
          </div>
          
          <div className="col-12 col-md-4">
            <h3>Contact Us</h3>
            <address className="footer-contact">
              <p><i className="pi pi-map-marker"></i> Norzin Lam, Thimphu, Bhutan</p>
              <p><i className="pi pi-phone"></i> +975 2 328 943</p>
              <p><i className="pi pi-envelope"></i> info@bhutanhimalayantravels.bt</p>
              <p><i className="pi pi-clock"></i> Mon-Fri: 9am-5pm, Sat: 9am-12pm</p>
            </address>
            
            <div className="newsletter-signup">
              <h4>Subscribe to Our Newsletter</h4>
              <form className="flex newsletter-form">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="newsletter-input" 
                  aria-label="Email for newsletter"
                />
                <Button 
                  icon="pi pi-arrow-right" 
                  className="newsletter-btn"
                  aria-label="Subscribe to newsletter"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="grid">
            <div className="col-12 col-md-6 text-left footer-copyright">
              <p>&copy; {currentYear} Bhutan Himalayan Travels. All rights reserved.</p>
            </div>
            <div className="col-12 col-md-6 text-right footer-terms">
              <Link href="#" className="footer-terms-link">Privacy Policy</Link>
              <Link href="#" className="footer-terms-link">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;