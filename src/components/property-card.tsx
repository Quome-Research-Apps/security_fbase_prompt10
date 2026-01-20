import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BedDouble, Bath, Ruler, MapPin, DollarSign } from 'lucide-react';
import type { Property, SearchCriteria } from '@/lib/types';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { PropertySummaryDialog } from './property-summary-dialog';

interface PropertyCardProps {
  property: Property;
  searchCriteria: SearchCriteria;
}

export function PropertyCard({ property, searchCriteria }: PropertyCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Dialog>
      <Card className="overflow-hidden flex flex-col h-full group transition-all duration-300 hover:shadow-accent/20 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0 relative">
          <Image
            src={property.imageUrl}
            alt={property.title}
            width={600}
            height={400}
            className="object-cover w-full h-48 group-hover:scale-105 transition-transform duration-300"
            data-ai-hint={property.imageHint}
          />
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl mb-2 leading-tight h-14">
            {property.title}
          </CardTitle>
          <div className="flex items-center text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{property.location}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="flex items-center">
              <BedDouble className="w-4 h-4 mr-2 text-primary" />
              <span>{property.bedrooms} beds</span>
            </div>
            <div className="flex items-center">
              <Bath className="w-4 h-4 mr-2 text-primary" />
              <span>{property.bathrooms} baths</span>
            </div>
            <div className="flex items-center">
              <Ruler className="w-4 h-4 mr-2 text-primary" />
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center bg-secondary/50">
          <p className="text-xl font-bold text-primary flex items-center">
             <DollarSign className="w-5 h-5 mr-1" />{formatCurrency(property.price).replace('$', '')}
          </p>
          <DialogTrigger asChild>
            <Button variant="outline">View Details</Button>
          </DialogTrigger>
        </CardFooter>
      </Card>
      <PropertySummaryDialog property={property} searchCriteria={searchCriteria} />
    </Dialog>
  );
}
