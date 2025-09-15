import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import TestimonialSlider from '@/components/testimonial-slider';
import { CheckCircle } from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredServices = SERVICES.slice(0, 3);

  const getImageUrl = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
  }
  const getImageHint = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id)?.imageHint || '';
  }

  return (
    <div className="flex flex-col">
      <section className="bg-primary/5 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">
            Elevate Your Business to New Heights
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80">
            Service Hub provides expert solutions in consulting, marketing, and finance to help your business thrive in a competitive landscape.
          </p>
          <div className="mt-10 flex justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="/services">Our Services</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Core Services</h2>
            <p className="mt-4 text-lg text-foreground/60">
              Tailored services designed to meet your business needs.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <Card key={service.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <div className="relative h-48 w-full">
                  <Image
                    src={getImageUrl(service.imageId)}
                    alt={service.title}
                    fill
                    className="object-cover"
                    data-ai-hint={getImageHint(service.imageId)}
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <service.icon className="h-8 w-8 text-primary" />
                    <CardTitle className="font-headline">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-foreground/70">{service.shortDescription}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link href={`/services/${service.slug}`}>Learn More &rarr;</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-secondary/50 py-20 md:py-28">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={getImageUrl('why-choose-us')}
                    alt="Team collaboration"
                    fill
                    className="object-cover"
                    data-ai-hint={getImageHint('why-choose-us')}
                />
            </div>
            <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Why Choose Service Hub?</h2>
                <p className="mt-4 text-lg text-foreground/60">We are committed to your success. Our team of experts delivers results-driven strategies and unparalleled support.</p>
                <ul className="mt-8 space-y-4">
                    <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold">Expert Team</h3>
                            <p className="text-foreground/70">Our professionals have years of industry experience and a passion for excellence.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold">Customized Solutions</h3>
                            <p className="text-foreground/70">We tailor our services to fit your unique business goals and challenges.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-semibold">Proven Results</h3>
                            <p className="text-foreground/70">We have a track record of helping businesses like yours achieve measurable growth.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">What Our Clients Say</h2>
            <p className="mt-4 text-lg text-foreground/60">
              Real stories from businesses we've helped succeed.
            </p>
          </div>
          <div className="mt-12">
            <TestimonialSlider />
          </div>
        </div>
      </section>

       <section className="bg-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Ready to Grow Your Business?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Let's discuss how Service Hub can help you achieve your goals. Get in touch with us today for a free consultation.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/contact">Contact Us Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
