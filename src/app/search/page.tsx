'use client';

import { useState, useTransition } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2 } from "lucide-react";
import { getEcoFriendlyRecommendations, GetEcoFriendlyRecommendationsOutput } from '@/ai/flows/get-eco-friendly-recommendations';
import RecommendationsCard from '../dashboard/components/recommendations-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const SkeletonCard = () => (
    <div>
        <Card className="glass-card h-full">
            <CardContent className="flex h-full flex-col items-center justify-between gap-4 p-4 text-center">
                <Skeleton className="aspect-square w-full rounded-xl" />
                <div className="flex-1 w-full space-y-2">
                    <Skeleton className="h-5 w-3/4 mx-auto" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6 mx-auto" />
                </div>
                <Skeleton className="h-10 w-full rounded-lg" />
            </CardContent>
        </Card>
    </div>
)

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState<GetEcoFriendlyRecommendationsOutput | null>(null);
  const { toast } = useToast();

  const handleSearch = () => {
    if (!query.trim()) {
      return;
    }

    setResults(null);
    startTransition(async () => {
      try {
        const searchResults = await getEcoFriendlyRecommendations({
          productDescription: query,
        });
        setResults(searchResults);
      } catch (error) {
        console.error("Search failed:", error);
        toast({
          variant: "destructive",
          title: "Search Failed",
          description: "Could not perform the search. Please try again.",
        });
      }
    });
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 opacity-0 animate-fade-in-up">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Smart Product Search
        </h1>
        <p className="text-lg text-muted-foreground">
          Find products and compare their eco-impact.
        </p>
      </div>
      <div className="mt-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex w-full max-w-2xl mx-auto flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
            <div className="relative flex-grow w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for products like 'water bottle', 'shampoo'..." 
                    className="pl-12 h-12 text-lg w-full" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyPress}
                    disabled={isPending}
                />
            </div>
            <Button onClick={handleSearch} disabled={isPending} size="lg" className="button-glow w-full sm:w-auto">
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? 'Searching...' : 'Search'}
            </Button>
        </div>

        <div className="mt-8">
          {isPending && (
            <Card className="glass-card">
                <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                           <SkeletonCard key={i} />
                        ))}
                    </div>
                </CardContent>
            </Card>
          )}

          {results && results.length > 0 && <RecommendationsCard recommendations={results} title="Search Results" />}
          
          {!isPending && !results && (
            <div className="mt-16 flex h-96 items-center justify-center rounded-2xl border-2 border-dashed border-border">
                <p className="text-muted-foreground">Search for a product to see greener alternatives.</p>
            </div>
          )}

          {!isPending && results && results.length === 0 && (
             <div className="mt-16 flex h-96 items-center justify-center rounded-2xl border-2 border-dashed border-border">
                <p className="text-muted-foreground">No results found. Try another search term.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
