import { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Bhutan Himalayan Travels to plan your journey to the Land of the Thunder Dragon. Our travel experts are here to help create your perfect Bhutanese experience.'
};

export default function ContactPage() {
  return (
    <>
      <div className="contact-hero">
        <div className="contact-hero-overlay">
          <div className="contact-hero-content">
            <h1>Contact Us</h1>
            <p>Let us help you plan your perfect Bhutan journey</p>
          </div>
        </div>
      </div>
      
      <section className="container mx-auto p-4 my-8">
        <div className="p-grid">
          <div className="p-col-12 p-lg-6">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>
                Our Bhutan travel specialists are here to help you create your dream journey to the Land of the 
                Thunder Dragon. Whether you're interested in one of our curated tours or want to design a 
                custom itinerary, we're ready to assist you every step of the way.
              </p>
              
              <div className="contact-details">
                <div className="contact-detail-item">
                  <i className="pi pi-map-marker"></i>
                  <div>
                    <h3>Office Address</h3>
                    <p>Norzin Lam, Near Clock Tower Square</p>
                    <p>Thimphu, Bhutan</p>
                  </div>
                </div>
                
                <div className="contact-detail-item">
                  <i className="pi pi-phone"></i>
                  <div>
                    <h3>Phone</h3>
                    <p>+975 2 328 943 (Office)</p>
                    <p>+975 17 123 456 (Mobile)</p>
                  </div>
                </div>
                
                <div className="contact-detail-item">
                  <i className="pi pi-envelope"></i>
                  <div>
                    <h3>Email</h3>
                    <p>info@bhutanhimalayantravels.bt</p>
                    <p>bookings@bhutanhimalayantravels.bt</p>
                  </div>
                </div>
                
                <div className="contact-detail-item">
                  <i className="pi pi-clock"></i>
                  <div>
                    <h3>Office Hours</h3>
                    <p>Monday to Friday: 9:00 AM - 5:00 PM</p>
                    <p>Saturday: 9:00 AM - 12:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
              
              <div className="social-media">
                <h3>Connect With Us</h3>
                <div className="social-icons">
                  <a href="#" className="social-icon">
                    <i className="pi pi-facebook"></i>
                  </a>
                  <a href="#" className="social-icon">
                    <i className="pi pi-instagram"></i>
                  </a>
                  <a href="#" className="social-icon">
                    <i className="pi pi-twitter"></i>
                  </a>
                  <a href="#" className="social-icon">
                    <i className="pi pi-youtube"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-col-12 p-lg-6">
            <ContactForm />
          </div>
        </div>
      </section>
      
      <section className="map-section">
        <h2 className="text-center mb-4">Find Us</h2>
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14166.282863507797!2d89.6313113!3d27.4712862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e19419962037f5%3A0x7925a827a7bd0ec3!2sThimphu%2C%20Bhutan!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus" 
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </>
  );
}