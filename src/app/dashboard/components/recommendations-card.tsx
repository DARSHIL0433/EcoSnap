import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { GetEcoFriendlyRecommendationsOutput } from '@/ai/flows/get-eco-friendly-recommendations';
import { Star } from 'lucide-react';

interface RecommendationsCardProps {
  recommendations: GetEcoFriendlyRecommendationsOutput;
  title?: string;
}

export default function RecommendationsCard({
  recommendations,
  title = 'Greener Alternatives',
}: RecommendationsCardProps) {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2">
            {recommendations.map((item, index) => (
              <CarouselItem key={index} className="pl-2 md:basis-1/2">
                <div className="p-1">
                  <Card className="glass-card h-full transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
                    <CardContent className="flex h-full flex-col items-center justify-between gap-4 p-4 text-center">
                      <div className="relative w-full aspect-square">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="rounded-xl object-cover"
                        />
                        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-background/70 px-3 py-1 text-sm font-bold text-primary backdrop-blur-sm border border-primary/50">
                          <Star className="h-4 w-4" />
                          <span>{item.ecoScore}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-headline text-lg font-semibold">{item.name}</h4>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {item.reason}
                        </p>
                      </div>
                      <div className="w-full space-y-2 pt-2 self-end">
                        <h5 className="text-left text-sm font-semibold text-muted-foreground">
                          Price Comparison:
                        </h5>
                        {item.priceComparisons && item.priceComparisons.map((comp, compIndex) => (
                          <Button
                            asChild
                            key={compIndex}
                            variant="secondary"
                            className="w-full justify-between"
                          >
                            <Link href={comp.link} target="_blank" rel="noopener noreferrer">
                              <span>{comp.platform}</span>
                              <span className="font-bold">{comp.price}</span>
                            </Link>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </CardContent>
    </Card>
  );
}
