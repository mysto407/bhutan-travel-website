'use client';

import React, { useState, useEffect } from 'react';
import TourCard from './TourCard';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';

interface Tour {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  duration: number;
  price: number;
  mainImage: string;
  category: string;
}

interface TourListProps {
  tours: Tour[];
}

const TourList: React.FC<TourListProps> = ({ tours }) => {
  const [filteredTours, setFilteredTours] = useState<Tour[]>(tours);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categoryOptions = [
    { label: 'All Categories', value: null },
    { label: 'Cultural', value: 'cultural' },
    { label: 'Trekking', value: 'trekking' },
    { label: 'Festival', value: 'festival' }
  ];

  useEffect(() => {
    let result = [...tours];
    
    // Apply category filter
    if (categoryFilter) {
      result = result.filter(tour => tour.category === categoryFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        tour => 
          tour.title.toLowerCase().includes(term) || 
          tour.shortDescription.toLowerCase().includes(term)
      );
    }
    
    setFilteredTours(result);
  }, [categoryFilter, searchTerm, tours]);

  return (
    <div className="tour-list">
      <div className="p-grid tour-filters">
        <div className="p-col-12 p-md-6">
          <span className="p-input-icon-left w-full">
            <i className="pi pi-search" />
            <InputText 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              placeholder="Search tours..." 
              className="w-full"
            />
          </span>
        </div>
        <div className="p-col-12 p-md-6">
          <Dropdown 
            value={categoryFilter} 
            options={categoryOptions} 
            onChange={(e) => setCategoryFilter(e.value)} 
            placeholder="Filter by Category" 
            className="w-full"
          />
        </div>
      </div>
      
      <div className="p-grid">
        {filteredTours.length > 0 ? (
          filteredTours.map(tour => (
            <div key={tour.id} className="p-col-12 p-md-6 p-lg-4">
              <TourCard {...tour} />
            </div>
          ))
        ) : (
          <div className="p-col-12 tour-list-empty">
            <p>No tours match your current filters. Please try different criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TourList;