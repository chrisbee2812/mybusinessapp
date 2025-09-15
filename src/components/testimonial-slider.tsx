'use client';

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TESTIMONIALS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export default function TestimonialSlider() {

  const getImageUrl = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
  }
  const getImageHint = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id)?.imageHint || '';
  }

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {TESTIMONIALS.map((testimonial) => (
          <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1 h-full">
              <Card className="h-full flex flex-col justify-between">
                <CardContent className="flex flex-col items-start gap-4 p-6">
                  <p className="text-lg font-style: italic text-foreground/80">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4 pt-4">
                     <Avatar>
                      <AvatarImage src={getImageUrl(testimonial.imageId)} alt={testimonial.author} data-ai-hint={getImageHint(testimonial.imageId)} />
                      <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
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
  );
}
