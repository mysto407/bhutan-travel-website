import TourList from '@/components/tours/TourList';
import toursData from '@/data/tours.json';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tour Packages',
  description: 'Explore our carefully curated Bhutan tour packages, including cultural tours, trekking adventures, and festival experiences.'
};

export default function ToursPage() {
  return (
    <>
      <div className="tours-hero">
        <div className="tours-hero-overlay">
          <div className="tours-hero-content">
            <h1>Discover Our Tour Packages</h1>
            <p>Experience the best of Bhutan with our carefully crafted journeys</p>
          </div>
        </div>
      </div>
      
      <section className="container mx-auto p-4 my-8">
        <div className="p-grid">
          <div className="p-col-12">
            <h2 className="section-title">Our Bhutan Tours</h2>
            <p className="section-subtitle">Immerse yourself in the culture, nature, and spirituality of Bhutan</p>
            
            <div className="tours-intro mb-6">
              <p>
                Our tour packages are designed to provide authentic experiences while ensuring comfort 
                and convenience. Each journey showcases different aspects of Bhutan's rich heritage, 
                breathtaking landscapes, and spiritual traditions, led by our knowledgeable local guides.
              </p>
              <p>
                Browse our selection below or contact us for a customized itinerary tailored to your interests.
              </p>
            </div>
            
            <TourList tours={toursData} />
          </div>
        </div>
      </section>
    </>
  );
}