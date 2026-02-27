import FullScreenHero from '@/components/home/FullScreenHero';
import CompanyIntro from '@/components/home/CompanyIntro';
import TourCard from '@/components/tours/TourCard';
import { Button } from 'primereact/button';
import Link from 'next/link';
import toursData from '@/data/tours.json';

export default function HomePage() {
  // Get only 3 tours for the featured section
  const featuredTours = toursData.slice(0, 3);
  
  return (
    <>
      {/* Full-screen hero banner with floating nav */}
      <FullScreenHero />
      
      {/* Company Introduction */}
      <section className="container mx-auto p-4 my-8 animate-fade-up">
        <CompanyIntro />
      </section>
      
      {/* Featured Tours */}
      <section className="featured-tours container mx-auto p-4 my-8">
        <div className="text-center mb-6">
          <h2 className="section-title">Our Featured Tours</h2>
          <p className="section-subtitle">Discover Bhutan's Top Experiences</p>
        </div>
        
        <div className="grid">
          {featuredTours.map(tour => (
            <div key={tour.id} className="col-12 col-md-6 col-lg-4">
              <TourCard {...tour} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-6">
          <Link href="/tours">
            <Button 
              label="View All Tours" 
              icon="pi pi-arrow-right" 
              iconPos="right"
              className="p-button-rounded p-button-lg"
            />
          </Link>
        </div>
      </section>
      
      {/* Testimonials Section with Enhanced Styling */}
      <section className="testimonials py-8 my-8">
        <div className="container mx-auto p-4">
          <div className="text-center mb-6">
            <h2 className="section-title">What Our Travelers Say</h2>
            <p className="section-subtitle">Experiences from Our Guests</p>
          </div>
          
          <div className="grid">
            <div className="col-12 col-md-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <p>"Our trip to Bhutan was truly life-changing. The natural beauty, rich culture, and warm hospitality of the Bhutanese people exceeded all our expectations. Our guide was knowledgeable and friendly, making our journey even more special."</p>
                </div>
                <div className="testimonial-author">
                  <h4>Sarah & John</h4>
                  <p>Cultural Tour, 2024</p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <p>"The trekking experience in Bhutan was unlike any other. Breathtaking mountain views, pristine forests, and the peaceful atmosphere made this trip unforgettable. The team at Bhutan Himalayan Travels took care of everything perfectly."</p>
                </div>
                <div className="testimonial-author">
                  <h4>Michael Turner</h4>
                  <p>Himalayan Trekking, 2024</p>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-md-4">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <p>"Attending the Paro Tshechu festival was the highlight of our journey. The colorful masks, traditional dances, and the devotion of local people created a magical atmosphere. Thank you for this immersive cultural experience!"</p>
                </div>
                <div className="testimonial-author">
                  <h4>Emily & David</h4>
                  <p>Festival Tour, 2023</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action Section */}
      <section className="cta-section container mx-auto p-4 my-8 text-center">
        <div className="cta-content bg-light rounded shadow p-4 py-8">
          <h2>Ready to Experience the Magic of Bhutan?</h2>
          <p className="section-subtitle">Our travel experts are ready to help you plan your perfect journey</p>
          <div className="flex justify-center gap-4 mt-6">
            <Link href="/tours">
              <Button 
                label="Browse Tours" 
                icon="pi pi-map" 
                className="p-button-lg"
                iconPos="left"
              />
            </Link>
            <Link href="/contact">
              <Button 
                label="Contact Us" 
                icon="pi pi-envelope" 
                className="p-button-outlined p-button-lg"
                iconPos="left"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}