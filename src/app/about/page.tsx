import Image from 'next/image';
import { TEAM_MEMBERS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Medal, Eye, Target } from 'lucide-react';

export default function AboutPage() {
  const getImageUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
  const getImageHint = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageHint || '';

  return (
    <div>
      <section className="relative h-[400px] bg-primary/10 flex items-center justify-center">
        <Image
          src={getImageUrl('about-hero')}
          alt="Our office"
          fill
          className="object-cover opacity-20"
          data-ai-hint={getImageHint('about-hero')}
        />
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">About Service Hub</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            We are a team of passionate experts dedicated to helping your business succeed.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Target className="h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold font-headline">Our Mission</h2>
              <p className="mt-2 text-foreground/70">To provide innovative and effective business solutions that drive growth, efficiency, and success for our clients.</p>
            </div>
            <div className="flex flex-col items-center">
              <Eye className="h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold font-headline">Our Vision</h2>
              <p className="mt-2 text-foreground/70">To be the most trusted and sought-after business service provider, known for our commitment to excellence and client satisfaction.</p>
            </div>
            <div className="flex flex-col items-center">
              <Medal className="h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold font-headline">Our Values</h2>
              <p className="mt-2 text-foreground/70">Integrity, Collaboration, Innovation, and a relentless focus on delivering results for our clients.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="py-20 md:py-28 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Meet Our Leadership Team</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/60">
              The driving force behind our success and yours.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <Card key={member.id} className="text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex flex-col items-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={getImageUrl(member.imageId)} alt={member.name} data-ai-hint={getImageHint(member.imageId)} />
                    <AvatarFallback>{member.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
