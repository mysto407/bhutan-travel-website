'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const FloatingNav: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const menuItems = [
    { 
      title: 'Home', 
      path: '/',
      image: '/images/hero-banner.jpg' 
    },
    { 
      title: 'Tours', 
      path: '/tours',
      image: '/images/tours/cultural-tour.jpg' 
    },
    { 
      title: 'About', 
      path: '/about',
      image: '/images/tours/festival.jpg' 
    },
    { 
      title: 'Contact', 
      path: '/contact',
      image: '/images/tours/himalayan-trek.jpg' 
    }
  ];

  return (
    <div 
      className={`floating-nav ${isOpen ? 'open' : ''}`}
      ref={menuRef}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="nav-button" onClick={() => setIsOpen(!isOpen)}>
        <div className="nav-circle-wrapper">
          <span className="nav-circle-segment top-left"></span>
          <span className="nav-circle-segment top-right"></span>
          <span className="nav-circle-segment bottom-left"></span>
          <span className="nav-circle-segment bottom-right"></span>
        </div>
        <span className="nav-label">
          <span className="label-text">Menu</span>
        </span>
      </div>

      <div className="nav-menu">
        <div className="nav-menu-bg"></div>
        <div className="nav-menu-items">
          {menuItems.map((item, index) => (
            <Link href={item.path} key={index}>
              <div className="nav-menu-item">
                <div className="menu-item-image">
                  <div className="image-wrapper">
                    <div className="image-container">
                      <Image 
                        src={item.image} 
                        alt={item.title}
                        width={150}
                        height={150}
                        className="menu-image"
                      />
                    </div>
                  </div>
                </div>
                <div className="menu-item-content">
                  <span className="menu-item-title">{item.title}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingNav;