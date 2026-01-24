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
}

export default function RecommendationsCard({
  recommendations,
}: RecommendationsCardProps) {
  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Greener Alternatives
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Carousel
          opts={{
            align: 'start',
          }}
          className="w-full"
        >
          <CarouselContent>
            {recommendations.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex h-full flex-col items-center justify-between gap-4 p-4 text-center">
                      <div className="relative w-full aspect-square">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="rounded-md object-cover"
                        />
                        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-primary/80 px-2 py-1 text-xs font-bold text-primary-foreground backdrop-blur-sm">
                          <Star className="h-3 w-3" />
                          <span>{item.ecoScore}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-headline font-semibold">{item.name}</h4>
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
