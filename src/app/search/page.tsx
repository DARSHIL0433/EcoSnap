'use client';

import { useState, useTransition } from 'react';
import { Button } from "@/components/ui/button";
import { Search, Loader2 } from "lucide-react";
import { getEcoFriendlyRecommendations, GetEcoFriendlyRecommendationsOutput } from '@/ai/flows/get-eco-friendly-recommendations';
import RecommendationsCard from '../dashboard/components/recommendations-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { motion } from 'framer-motion';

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
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-2"
      >
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Smart Product Search
        </h1>
        <p className="text-lg text-muted-foreground">
          Find products and compare their eco-impact.
        </p>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12"
      >
        <div className="flex w-full max-w-3xl mx-auto flex-col sm:flex-row items-stretch space-y-3 sm:space-y-0 sm:space-x-3">
            {/* Premium Input Container */}
            <div className="relative flex-grow group">
                <div className="absolute -inset-1 bg-primary-gradient rounded-full blur opacity-0 group-focus-within:opacity-20 transition duration-500"></div>
                <div className="relative flex items-center bg-secondary dark:bg-ecosnap-teal-dark border border-border dark:border-white/10 rounded-full px-6 focus-within:border-ecosnap-pink/50 transition-all shadow-xl">
                    <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                    <input 
                        placeholder="Search for products (e.g., water bottle, shampoo)..." 
                        className="flex-1 bg-transparent border-none text-foreground dark:text-ecosnap-off-white placeholder:text-muted-foreground dark:placeholder:text-ecosnap-text-muted focus:ring-0 text-lg py-4 ml-3" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyPress}
                        disabled={isPending}
                    />
                </div>
            </div>
            
            {/* Refined Search Button */}
            <Button 
                onClick={handleSearch} 
                disabled={isPending} 
                size="lg" 
                className="bg-primary-gradient text-white rounded-full px-10 hover:scale-105 transition-all shadow-lg shadow-pink-900/20 w-full sm:w-auto font-bold h-auto min-h-[56px] text-lg"
            >
                {isPending ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                    <>
                        <Search className="sm:hidden mr-2 h-5 w-5" />
                        Search
                    </>
                )}
            </Button>
        </div>

        <div className="mt-16">
          {isPending && (
            <div className="space-y-8">
                <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    <h3 className="font-bold text-lg text-muted-foreground">Finding greener alternatives...</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, i) => (
                       <SkeletonCard key={i} />
                    ))}
                </div>
            </div>
          )}

          {results && results.length > 0 && (
            <div className="animate-fade-in-up">
                <RecommendationsCard recommendations={results} title="Search Results" />
            </div>
          )}
          
          {!isPending && !results && (
            <div className="mt-16 flex flex-col items-center justify-center h-80 rounded-[40px] border-2 border-dashed border-border/50 bg-secondary/20">
                <Search className="h-12 w-12 text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground font-medium">Enter a product name to see its environmental impact.</p>
            </div>
          )}

          {!isPending && results && results.length === 0 && (
             <div className="mt-16 flex flex-col items-center justify-center h-80 rounded-[40px] border-2 border-dashed border-border/50 bg-secondary/20">
                <Search className="h-12 w-12 text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground font-medium text-center px-6">We couldn't find eco-friendly alternatives for that search.<br/>Try something like "shampoo" or "laptop".</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
