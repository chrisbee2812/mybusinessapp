import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const getImageUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
  const getImageHint = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageHint || '';
  const otherServices = SERVICES.filter(s => s.id !== service.id).slice(0, 3);

  return (
    <div>
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">{service.title}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">{service.shortDescription}</p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
              <Image
                src={getImageUrl(service.imageId)}
                alt={service.title}
                fill
                className="object-cover"
                data-ai-hint={getImageHint(service.imageId)}
              />
            </div>
            <div className="prose prose-lg max-w-none text-foreground/80">
              <h2 className="font-headline text-2xl font-bold">Service Overview</h2>
              <p>{service.longDescription}</p>
              
              <h3 className="font-headline text-xl font-bold mt-8">Key Benefits</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-accent" /> Strategic Growth</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-accent" /> Increased Efficiency</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-accent" /> Expert Guidance</li>
                <li className="flex items-center gap-2"><Check className="h-5 w-5 text-accent" /> Measurable Results</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-8">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline">Pricing Information</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{service.price}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {service.price === 'Custom Pricing' ? 'Contact us for a personalized quote' : 'Billed monthly, cancel anytime.'}
                </p>
                <Button asChild size="lg" className="w-full mt-6">
                  <Link href="/contact">Get Started</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Other Services</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {otherServices.map(other => (
                            <li key={other.id}>
                                <Link href={`/services/${other.slug}`} className="font-medium text-primary hover:underline flex items-center gap-2">
                                  <other.icon className="h-4 w-4" />
                                  {other.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
