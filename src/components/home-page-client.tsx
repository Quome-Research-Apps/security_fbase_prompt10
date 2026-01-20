'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Property, SearchCriteria } from '@/lib/types';
import { PropertySearch } from './property-search';
import { PropertyGrid } from './property-grid';

interface HomePageClientProps {
  properties: Property[];
}

const initialCriteria: SearchCriteria = {
  priceRange: [0, 4000000],
  bedrooms: 'any',
  bathrooms: 'any',
  location: '',
};

export function HomePageClient({ properties }: HomePageClientProps) {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>(initialCriteria);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);

  const maxPrice = useMemo(() => Math.max(...properties.map(p => p.price), 0), [properties]);

  useEffect(() => {
    const filter = () => {
      let updatedProperties = properties;

      // Filter by location
      if (searchCriteria.location) {
        updatedProperties = updatedProperties.filter(p =>
          p.location.toLowerCase().includes(searchCriteria.location.toLowerCase())
        );
      }

      // Filter by price
      updatedProperties = updatedProperties.filter(
        p => p.price >= searchCriteria.priceRange[0] && p.price <= searchCriteria.priceRange[1]
      );

      // Filter by bedrooms
      if (searchCriteria.bedrooms !== 'any') {
        if (searchCriteria.bedrooms === 5) {
             updatedProperties = updatedProperties.filter(p => p.bedrooms >= searchCriteria.bedrooms);
        } else {
            updatedProperties = updatedProperties.filter(p => p.bedrooms === searchCriteria.bedrooms);
        }
      }

      // Filter by bathrooms
      if (searchCriteria.bathrooms !== 'any') {
        if (searchCriteria.bathrooms === 5) {
             updatedProperties = updatedProperties.filter(p => p.bathrooms >= searchCriteria.bathrooms);
        } else {
            updatedProperties = updatedProperties.filter(p => p.bathrooms === searchCriteria.bathrooms);
        }
      }

      setFilteredProperties(updatedProperties);
    };

    filter();
  }, [searchCriteria, properties]);

  return (
    <div className="space-y-8">
      <PropertySearch 
        criteria={searchCriteria} 
        onCriteriaChange={setSearchCriteria}
        maxPrice={maxPrice}
      />
      <PropertyGrid properties={filteredProperties} searchCriteria={searchCriteria} />
    </div>
  );
}
