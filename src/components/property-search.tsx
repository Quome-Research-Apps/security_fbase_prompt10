'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import type { SearchCriteria } from '@/lib/types';
import { Search } from 'lucide-react';

interface PropertySearchProps {
  criteria: SearchCriteria;
  onCriteriaChange: (criteria: SearchCriteria) => void;
  maxPrice: number;
}

export function PropertySearch({ criteria, onCriteriaChange, maxPrice }: PropertySearchProps) {
  const handlePriceChange = (value: [number, number]) => {
    onCriteriaChange({ ...criteria, priceRange: value });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCriteriaChange({ ...criteria, location: e.target.value });
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card className="border-2 border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary">Find Your Dream Home</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search by city, neighborhood, or address..."
            className="pl-10 text-lg py-6"
            value={criteria.location}
            onChange={handleInputChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <Label className="font-bold text-lg">Price Range</Label>
            <div className="flex justify-between text-sm text-muted-foreground">
                <span>{formatCurrency(criteria.priceRange[0])}</span>
                <span>{formatCurrency(criteria.priceRange[1])}</span>
            </div>
            <Slider
              min={0}
              max={maxPrice}
              step={10000}
              value={criteria.priceRange}
              onValueChange={handlePriceChange}
              className="w-full"
            />
          </div>

          <div className="space-y-4">
            <Label className="font-bold text-lg">Bedrooms</Label>
            <RadioGroup
              value={String(criteria.bedrooms)}
              onValueChange={(value) => onCriteriaChange({ ...criteria, bedrooms: value === 'any' ? 'any' : Number(value) })}
              className="flex space-x-2"
            >
              {['any', 1, 2, 3, 4, '5+'].map((val) => (
                <div key={val} className="flex items-center space-x-2">
                  <RadioGroupItem value={String(val === '5+' ? 5 : val)} id={`bed-${val}`} />
                  <Label htmlFor={`bed-${val}`}>{val}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-4">
            <Label className="font-bold text-lg">Bathrooms</Label>
            <RadioGroup
              value={String(criteria.bathrooms)}
              onValueChange={(value) => onCriteriaChange({ ...criteria, bathrooms: value === 'any' ? 'any' : Number(value) })}
              className="flex space-x-2"
            >
              {['any', 1, 2, 3, 4, '5+'].map((val) => (
                <div key={val} className="flex items-center space-x-2">
                  <RadioGroupItem value={String(val === '5+' ? 5 : val)} id={`bath-${val}`} />
                  <Label htmlFor={`bath-${val}`}>{val}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
