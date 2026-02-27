'use client';

import React from 'react';
import { Galleria } from 'primereact/galleria';
import Image from 'next/image';

interface GalleryClientProps {
  images: string[];
  title: string;
}

const GalleryClient: React.FC<GalleryClientProps> = ({ images, title }) => {
  const itemTemplate = (item: string) => {
    return (
      <div className="gallery-item">
        <Image 
          src={item} 
          alt={title} 
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
    );
  };
  
  const thumbnailTemplate = (item: string) => {
    return (
      <div className="gallery-thumbnail">
        <Image 
          src={item} 
          alt={title} 
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
    );
  };

  return (
    <Galleria 
      value={images} 
      responsiveOptions={[
        {
          breakpoint: '1024px',
          numVisible: 5
        },
        {
          breakpoint: '768px',
          numVisible: 3
        },
        {
          breakpoint: '560px',
          numVisible: 1
        }
      ]} 
      item={itemTemplate} 
      thumbnail={thumbnailTemplate} 
      numVisible={5} 
      circular 
      autoPlay 
      transitionInterval={3000}
      style={{ maxWidth: '800px' }}
    />
  );
};

export default GalleryClient;