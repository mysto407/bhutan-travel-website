'use client';

import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import Link from 'next/link';
import Image from 'next/image';

interface TourCardProps {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  duration: number;
  price: number;
  mainImage: string;
  category: string;
}

const TourCard: React.FC<TourCardProps> = ({
  id,
  slug,
  title,
  shortDescription,
  duration,
  price,
  mainImage,
  category
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'cultural':
        return 'success';
      case 'trekking':
        return 'warning';
      case 'festival':
        return 'danger';
      default:
        return 'info';
    }
  };

  const getCategoryLabel = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  // Features section - new addition to the card
  const features = (
    <div className="tour-features">
      <div className="tour-feature">
        <i className="pi pi-calendar"></i>
        <span>{duration} days</span>
      </div>
      <div className="tour-feature">
        <i className="pi pi-dollar"></i>
        <span>${price} USD</span>
      </div>
      <div className="tour-feature">
        <i className="pi pi-tag"></i>
        <span>{getCategoryLabel(category)}</span>
      </div>
    </div>
  );

  const footer = (
    <div className="tour-card-footer">
      <Link href={`/tours/${slug}`}>
        <Button 
          label="View Details" 
          icon="pi pi-arrow-right" 
          iconPos="right"
          className="p-button-rounded p-button-primary"
        />
      </Link>
    </div>
  );

  const header = (
    <div className="tour-card-image-container">
      <div className="tour-card-image">
        <Image 
          src={mainImage} 
          alt={title} 
          fill
          style={{ objectFit: 'cover' }}
          priority={id <= 3} 
        />
      </div>
      <Tag 
        value={getCategoryLabel(category)} 
        severity={getCategoryColor(category)} 
        className="tour-category-tag"
      />
    </div>
  );

  return (
    <Card 
      title={title}
      subTitle={null}
      footer={footer} 
      header={header}
      className="tour-card"
    >
      {features}
      <p className="tour-card-description">{shortDescription}</p>
    </Card>
  );
};

export default TourCard;