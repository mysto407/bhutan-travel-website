'use client';

import React from 'react';
import { Timeline } from 'primereact/timeline';
import { Card } from 'primereact/card';
import { Divider } from 'primereact/divider';

interface Itinerary {
  day: number;
  title: string;
  description: string;
}

interface TourHighlightProps {
  highlights: string[];
  included: string[];
  notIncluded: string[];
  itinerary: Itinerary[];
}

const TourHighlight: React.FC<TourHighlightProps> = ({
  highlights,
  included,
  notIncluded,
  itinerary
}) => {
  const customizedMarker = (item: Itinerary) => {
    return (
      <span className="custom-marker shadow-1">
        <i className="pi pi-calendar"></i>
      </span>
    );
  };

  const customizedContent = (item: Itinerary) => {
    return (
      <Card title={`Day ${item.day}: ${item.title}`} className="itinerary-card">
        <p>{item.description}</p>
      </Card>
    );
  };

  return (
    <div className="tour-highlight">
      <div className="p-grid">
        <div className="p-col-12 p-md-6">
          <div className="highlight-section">
            <h3>Tour Highlights</h3>
            <ul className="highlight-list">
              {highlights.map((highlight, index) => (
                <li key={index}>
                  <i className="pi pi-check-circle highlight-icon"></i> {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="p-col-12 p-md-6">
          <div className="highlight-section">
            <h3>What's Included</h3>
            <ul className="included-list">
              {included.map((item, index) => (
                <li key={index}>
                  <i className="pi pi-check highlight-icon"></i> {item}
                </li>
              ))}
            </ul>
            
            <Divider />
            
            <h3>What's Not Included</h3>
            <ul className="not-included-list">
              {notIncluded.map((item, index) => (
                <li key={index}>
                  <i className="pi pi-times highlight-icon"></i> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      <div className="p-grid">
        <div className="p-col-12 itinerary-section">
          <h3>Itinerary</h3>
          <Timeline 
            value={itinerary} 
            marker={customizedMarker} 
            content={customizedContent} 
            className="itinerary-timeline"
          />
        </div>
      </div>
    </div>
  );
};

export default TourHighlight;