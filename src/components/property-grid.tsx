import type { Property, SearchCriteria } from '@/lib/types';
import { PropertyCard } from './property-card';

interface PropertyGridProps {
  properties: Property[];
  searchCriteria: SearchCriteria;
}

export function PropertyGrid({ properties, searchCriteria }: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="font-headline text-2xl mb-2">No Properties Found</h2>
        <p className="text-muted-foreground">
          Try adjusting your search criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} searchCriteria={searchCriteria} />
      ))}
    </div>
  );
}
