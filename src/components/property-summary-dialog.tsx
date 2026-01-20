'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BedDouble, Bath, Ruler, MapPin, Building, Sparkles, Loader2 } from 'lucide-react';
import type { Property, SearchCriteria } from '@/lib/types';
import { summarizeMatchingProperties, SummarizeMatchingPropertiesOutput } from '@/ai/flows/summarize-matching-properties';

interface PropertySummaryDialogProps {
  property: Property;
  searchCriteria: SearchCriteria;
}

export function PropertySummaryDialog({ property, searchCriteria }: PropertySummaryDialogProps) {
  const [summary, setSummary] = useState<SummarizeMatchingPropertiesOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };
  
  const handleGenerateSummary = async () => {
    setLoading(true);
    setError(null);
    setSummary(null);
    try {
      const result = await summarizeMatchingProperties({
        propertyDetails: JSON.stringify(property),
        userCriteria: JSON.stringify(searchCriteria),
      });
      setSummary(result);
    } catch (e) {
      setError('Failed to generate summary. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="font-headline text-3xl">{property.title}</DialogTitle>
        <div className="flex items-center text-muted-foreground pt-2">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{property.location}</span>
            <span className="mx-2">|</span>
            <Building className="w-4 h-4 mr-2" />
            <span>{property.type}</span>
        </div>
      </DialogHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div className="space-y-4">
          <div className="rounded-lg overflow-hidden">
            <Image
              src={property.imageUrl}
              alt={property.title}
              width={800}
              height={600}
              className="object-cover w-full"
              data-ai-hint={property.imageHint}
            />
          </div>
          <p className="text-3xl font-bold text-primary">{formatCurrency(property.price)}</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-2 rounded-md bg-muted">
                <BedDouble className="w-6 h-6 mx-auto mb-1 text-primary" />
                <p className="font-semibold">{property.bedrooms}</p>
                <p className="text-xs text-muted-foreground">Beds</p>
            </div>
            <div className="p-2 rounded-md bg-muted">
                <Bath className="w-6 h-6 mx-auto mb-1 text-primary" />
                <p className="font-semibold">{property.bathrooms}</p>
                <p className="text-xs text-muted-foreground">Baths</p>
            </div>
            <div className="p-2 rounded-md bg-muted">
                <Ruler className="w-6 h-6 mx-auto mb-1 text-primary" />
                <p className="font-semibold">{property.sqft.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">SqFt</p>
            </div>
          </div>
          <DialogDescription>{property.description}</DialogDescription>
        </div>
        <div className="space-y-4">
            <Card className="bg-secondary/50 border-accent">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-accent">
                        <Sparkles className="w-6 h-6" />
                        AI-Powered Analysis
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {!summary && !loading && (
                        <>
                            <p className="text-sm text-muted-foreground mb-4">
                                See how well this property matches your criteria. Our AI will analyze the details and provide a personalized summary and desirability score.
                            </p>
                            <Button onClick={handleGenerateSummary} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                <Sparkles className="w-4 h-4 mr-2" />
                                Generate AI Summary
                            </Button>
                        </>
                    )}
                    {loading && (
                        <div className="flex items-center justify-center h-24">
                            <Loader2 className="w-8 h-8 animate-spin text-accent" />
                            <p className="ml-4">Analyzing property...</p>
                        </div>
                    )}
                    {error && <p className="text-destructive text-sm">{error}</p>}
                    {summary && (
                        <div className="space-y-4 animate-in fade-in-50">
                            <div>
                                <h4 className="font-bold mb-1">Desirability Score</h4>
                                <div className="flex items-center gap-4">
                                  <Progress value={summary.desirabilityScore} className="w-full h-3 bg-background" />
                                  <span className="font-bold text-lg text-accent">{summary.desirabilityScore}/100</span>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold mb-1">AI Summary</h4>
                                <p className="text-sm text-muted-foreground bg-background/50 p-3 rounded-md">{summary.summary}</p>
                            </div>
                             <Button onClick={handleGenerateSummary} variant="ghost" size="sm" className="w-full">
                                Regenerate
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </DialogContent>
  );
}
