'use client';

import { useState, useTransition } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { getEcoFriendlyRecommendations, GetEcoFriendlyRecommendationsOutput } from '@/ai/flows/get-eco-friendly-recommendations';
import RecommendationsCard from '../dashboard/components/recommendations-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const SkeletonCard = () => (
    <div className="p-1">
        <Card className="h-full">
            <CardContent className="flex h-full flex-col items-center justify-between gap-4 p-4 text-center">
                <Skeleton className="aspect-square w-full rounded-md" />
                <div className="flex-1 w-full space-y-2">
                    <Skeleton className="h-5 w-3/4 mx-auto" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6 mx-auto" />
                </div>
                <Skeleton className="h-10 w-full" />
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
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Smart Product Search
        </h1>
        <p className="text-muted-foreground">
          Find products and compare their eco-impact.
        </p>
      </div>
      <div className="mt-8">
        <div className="flex w-full max-w-2xl mx-auto items-center space-x-2">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search for products like 'water bottle', 'shampoo'..." 
                    className="pl-10" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyPress}
                    disabled={isPending}
                />
            </div>
            <Button onClick={handleSearch} disabled={isPending}>
                {isPending ? 'Searching...' : 'Search'}
            </Button>
        </div>

        <div className="mt-8">
          {isPending && (
            <Card className="bg-card/70 backdrop-blur-sm">
                <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 -m-1">
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                    </div>
                </CardContent>
            </Card>
          )}

          {results && results.length > 0 && <RecommendationsCard recommendations={results} />}
          
          {!isPending && !results && (
            <div className="mt-8 flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">Search for a product to see greener alternatives.</p>
            </div>
          )}

          {!isPending && results && results.length === 0 && (
             <div className="mt-8 flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">No results found. Try another search term.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
