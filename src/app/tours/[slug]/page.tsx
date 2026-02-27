import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import TourHighlight from '@/components/tours/TourHighlight';
import toursData from '@/data/tours.json';

// Generate static pages for each tour
export async function generateStaticParams() {
  return toursData.map(tour => ({
    slug: tour.slug,
  }));
}

// Dynamic metadata for each tour
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tour = toursData.find(t => t.slug === params.slug);
  
  if (!tour) {
    return {
      title: 'Tour Not Found',
    };
  }
  
  return {
    title: tour.title,
    description: tour.shortDescription,
  };
}

export default function TourPage({ params }: { params: { slug: string } }) {
  const tour = toursData.find(t => t.slug === params.slug);
  
  if (!tour) {
    notFound();
  }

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
  
  return (
    <>
      <div className="tour-details-hero">
        <div className="tour-details-hero-image">
          <Image 
            src={tour.mainImage} 
            alt={tour.title} 
            fill
            style={{ objectFit: 'cover' }}
            priority 
          />
        </div>
        <div className="tour-details-hero-overlay">
          <div className="tour-details-hero-content">
            <Tag 
              value={getCategoryLabel(tour.category)} 
              severity={getCategoryColor(tour.category)} 
              className="tour-category-tag mb-2"
            />
            <h1>{tour.title}</h1>
            <p className="tour-duration-price">
              <span><i className="pi pi-calendar"></i> {tour.duration} days</span>
              <span><i className="pi pi-dollar"></i> ${tour.price} per person</span>
            </p>
          </div>
        </div>
      </div>
      
      <section className="container mx-auto p-4 my-8">
        <div className="p-grid">
          <div className="p-col-12 p-lg-8">
            <div className="tour-description mb-6">
              <h2>Overview</h2>
              <p>{tour.longDescription}</p>
            </div>
            
            <div className="tour-gallery mb-6">
              <h2>Tour Gallery</h2>
              {/* Note: Client Component for Galleria will need to be implemented separately */}
              <div className="gallery-placeholder">
                <p>Tour gallery images will be displayed here</p>
              </div>
            </div>
            
            <TourHighlight 
              highlights={tour.highlights}
              included={tour.included}
              notIncluded={tour.notIncluded}
              itinerary={tour.itinerary}
            />
          </div>
          
          <div className="p-col-12 p-lg-4">
            <div className="tour-booking-card">
              <div className="booking-card-header">
                <h3>Book This Tour</h3>
                <p className="price-display">
                  <span className="price">${tour.price}</span> per person
                </p>
              </div>
              
              <div className="booking-card-body">
                <p>
                  <i className="pi pi-calendar"></i> Duration: {tour.duration} days
                </p>
                <p>
                  <i className="pi pi-users"></i> Group size: 2-12 people
                </p>
                <p>
                  <i className="pi pi-map"></i> Tour type: {getCategoryLabel(tour.category)}
                </p>
                <p>
                  <i className="pi pi-home"></i> Accommodation: 3-4 star hotels
                </p>
                
                <div className="booking-actions">
                  <Link href="/contact">
                    <Button 
                      label="Book Now" 
                      icon="pi pi-calendar-plus" 
                      className="p-button-lg p-button-danger w-full mb-2" 
                    />
                  </Link>
                  <Link href="/contact">
                    <Button 
                      label="Contact For Details" 
                      icon="pi pi-envelope" 
                      className="p-button-lg p-button-outlined w-full" 
                    />
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="tour-related-info mt-4">
              <h3>Why Book With Us?</h3>
              <ul className="booking-features">
                <li><i className="pi pi-check-circle"></i> Certified local guides</li>
                <li><i className="pi pi-check-circle"></i> Flexible booking policy</li>
                <li><i className="pi pi-check-circle"></i> 24/7 customer support</li>
                <li><i className="pi pi-check-circle"></i> Customizable itineraries</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}