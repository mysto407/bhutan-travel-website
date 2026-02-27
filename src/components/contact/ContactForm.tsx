'use client';

import React, { useState, useRef } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tourType, setTourType] = useState(null);
  const [travelDate, setTravelDate] = useState<Date | null>(null); // Changed to Date | null
  const [groupSize, setGroupSize] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const toast = useRef<Toast>(null);
  
  const tourOptions = [
    { label: 'Cultural Tour', value: 'cultural' },
    { label: 'Trekking Adventure', value: 'trekking' },
    { label: 'Festival Tour', value: 'festival' },
    { label: 'Custom Package', value: 'custom' }
  ];
  
  const groupSizeOptions = [
    { label: '1-2 people', value: '1-2' },
    { label: '3-5 people', value: '3-5' },
    { label: '6-10 people', value: '6-10' },
    { label: 'More than 10 people', value: '10+' }
  ];
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      toast.current?.show({
        severity: 'success',
        summary: 'Request Submitted',
        detail: 'Thank you for your inquiry. We will contact you soon!',
        life: 5000
      });
      
      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setTourType(null);
      setTravelDate(null);
      setGroupSize(null);
      setMessage('');
    }, 1500);
  };
  
  return (
    <div className="contact-form-container">
      <Toast ref={toast} />
      <Card title="Contact Us" className="contact-card">
        <form onSubmit={handleSubmit} className="p-fluid">
          <div className="p-grid">
            <div className="p-col-12 p-md-6">
              <div className="p-field">
                <label htmlFor="name">Your Name*</label>
                <InputText 
                  id="name" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>
            </div>
            
            <div className="p-col-12 p-md-6">
              <div className="p-field">
                <label htmlFor="email">Email Address*</label>
                <InputText 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>
            
            <div className="p-col-12 p-md-6">
              <div className="p-field">
                <label htmlFor="phone">Phone Number</label>
                <InputText 
                  id="phone" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                />
              </div>
            </div>
            
            <div className="p-col-12 p-md-6">
              <div className="p-field">
                <label htmlFor="tourType">Interested In</label>
                <Dropdown 
                  id="tourType" 
                  value={tourType} 
                  options={tourOptions} 
                  onChange={(e) => setTourType(e.value)} 
                  placeholder="Select a tour type" 
                />
              </div>
            </div>
            
            <div className="p-col-12 p-md-6">
              <div className="p-field">
                <label htmlFor="travelDate">Planned Travel Date</label>
                <Calendar 
                  id="travelDate" 
                  value={travelDate} 
                  onChange={(e) => setTravelDate(e.value as Date | null)} 
                  showIcon 
                  placeholder="Select a date" 
                  monthNavigator 
                  yearNavigator 
                  yearRange="2025:2030"
                  minDate={new Date()}
                  selectionMode="single"
                />
              </div>
            </div>
            
            <div className="p-col-12 p-md-6">
              <div className="p-field">
                <label htmlFor="groupSize">Group Size</label>
                <Dropdown 
                  id="groupSize" 
                  value={groupSize} 
                  options={groupSizeOptions} 
                  onChange={(e) => setGroupSize(e.value)} 
                  placeholder="Select group size" 
                />
              </div>
            </div>
            
            <div className="p-col-12">
              <div className="p-field">
                <label htmlFor="message">Your Message*</label>
                <InputTextarea 
                  id="message" 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)} 
                  required 
                  rows={5} 
                  autoResize 
                />
              </div>
            </div>
            
            <div className="p-col-12">
              <Button 
                type="submit" 
                label="Send Inquiry" 
                icon="pi pi-send" 
                className="p-button-lg" 
                loading={loading} 
              />
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ContactForm;