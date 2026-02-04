'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

const testimonials = [
  {
    quote:
      "EcoSnap changed my grocery routine. I've reduced my household plastic waste by 40% just by choosing the right alternatives.",
    name: 'Elena R.',
    location: 'Stockholm, SE',
  },
  {
    quote:
      'The community data helped me convince our local cafe to switch to compostable lids. The power of collective data is real.',
    name: 'Marcus T.',
    location: 'Austin, TX',
  },
  {
    quote:
      "Seeing the live impact stats made me feel like I'm part of something bigger. Every scan contributes to the bigger picture.",
    name: 'Sana K.',
    location: 'Berlin, DE',
  },
  {
    quote:
      'I never realized how much my choice of shampoo mattered for the environment until I used EcoSnap. Mind-blowing data.',
    name: 'David L.',
    location: 'Sydney, AU',
  },
];

const TestimonialCard = ({
  quote,
  name,
  location,
}: {
  quote: string;
  name: string;
  location: string;
}) => (
  <Card className="h-full border bg-card p-8 shadow-sm">
    <CardContent className="relative flex h-full flex-col justify-between p-0">
      <MessageSquare
        className="absolute -top-2 -left-2 h-8 w-8 text-secondary"
        strokeWidth={1}
      />
      <blockquote className="text-base text-foreground z-10">
        “{quote}”
      </blockquote>
      <div className="mt-6">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-muted-foreground">{location}</p>
      </div>
    </CardContent>
  </Card>
);

export function ImpactStories() {
  return (
    <section id="impact" className="bg-secondary py-24 md:py-32">
      <div
        className="container opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        <h2 className="text-center font-headline text-4xl font-bold">
          Impact Stories
        </h2>
        <p className="mb-12 text-center text-lg text-muted-foreground">
          Real stories from our community members around the world.
        </p>

        <Carousel
          opts={{ loop: true, align: 'start' }}
          className="mx-auto max-w-6xl"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem
                key={index}
                className="md:basis-1/2 lg:basis-1/3 pl-4"
              >
                <TestimonialCard {...testimonial} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-4">
            <CarouselPrevious className="static -translate-x-0" />
            <CarouselNext className="static -translate-x-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
