import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ServicesPage() {
  const getImageUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
  const getImageHint = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageHint || '';

  return (
    <div>
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">Our Services</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            A complete range of professional services to empower your business.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Card key={service.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <div className="relative h-56 w-full">
                  <Image
                    src={getImageUrl(service.imageId)}
                    alt={service.title}
                    fill
                    className="object-cover"
                    data-ai-hint={getImageHint(service.imageId)}
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <service.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-grow">
                      <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                      <CardDescription>{service.price}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-foreground/70">{service.shortDescription}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href={`/services/${service.slug}`}>View Details</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
