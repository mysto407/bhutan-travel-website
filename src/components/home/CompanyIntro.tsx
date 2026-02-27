'use client';

import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import Link from 'next/link';
import Image from 'next/image';

const CompanyIntro = () => {
  return (
    <div className="company-intro">
      <div className="text-center mb-6">
        <h2 className="section-title">Welcome to Bhutan Himalayan Travels</h2>
        <p className="section-subtitle">Your Gateway to the Last Shangri-La</p>
      </div>

      <div className="grid intro-content">
        <div className="col-12 col-lg-6 intro-text">
          <p className="intro-highlight">
            Founded in 2005, Bhutan Himalayan Travels is a premier tour operator specializing in 
            authentic Bhutanese experiences.
          </p>
          <p>
            As one of the country's most respected travel companies, 
            we pride ourselves on creating journeys that connect travelers with the unique spirit, 
            culture, and natural beauty of our Himalayan kingdom.
          </p>
          <p>
            Our team of experienced local guides brings deep knowledge and passion to every tour, 
            ensuring you experience Bhutan not just as a tourist, but as an honored guest.
          </p>
          <div className="intro-stats">
            <div className="intro-stat">
              <span className="intro-stat-number">18+</span>
              <span className="intro-stat-label">Years Experience</span>
            </div>
            <div className="intro-stat">
              <span className="intro-stat-number">5,000+</span>
              <span className="intro-stat-label">Happy Travelers</span>
            </div>
            <div className="intro-stat">
              <span className="intro-stat-number">50+</span>
              <span className="intro-stat-label">Tour Packages</span>
            </div>
          </div>
          <div className="intro-cta">
            <Link href="/contact">
              <Button 
                label="Discover Our Story" 
                icon="pi pi-arrow-right" 
                iconPos="right"
                className="p-button-rounded p-mt-3"
              />
            </Link>
          </div>
        </div>
        <div className="col-12 col-lg-6 intro-features">
          <div className="grid">
            <div className="col-12 col-md-6">
              <Card className="intro-card">
                <div className="intro-card-icon">
                  <i className="pi pi-check-circle"></i>
                </div>
                <h3>Authentic Experiences</h3>
                <p>Connect with local communities and experience genuine Bhutanese hospitality.</p>
              </Card>
            </div>
            <div className="col-12 col-md-6">
              <Card className="intro-card">
                <div className="intro-card-icon">
                  <i className="pi pi-users"></i>
                </div>
                <h3>Expert Local Guides</h3>
                <p>Our guides are certified professionals with deep cultural knowledge.</p>
              </Card>
            </div>
            <div className="col-12 col-md-6">
              <Card className="intro-card">
                <div className="intro-card-icon">
                  <i className="pi pi-heart"></i>
                </div>
                <h3>Sustainable Travel</h3>
                <p>We practice responsible tourism that respects Bhutan's environment and culture.</p>
              </Card>
            </div>
            <div className="col-12 col-md-6">
              <Card className="intro-card">
                <div className="intro-card-icon">
                  <i className="pi pi-star"></i>
                </div>
                <h3>Tailor-Made Journeys</h3>
                <p>Custom itineraries designed around your interests and preferences.</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyIntro;