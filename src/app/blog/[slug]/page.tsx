import { notFound } from 'next/navigation';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TEAM_MEMBERS } from '@/lib/data';

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const author = TEAM_MEMBERS.find(member => member.name === post.author);
  
  const getImageUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';
  const getImageHint = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageHint || '';

  return (
    <article className="container mx-auto max-w-3xl py-12 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-headline text-primary">{post.title}</h1>
        <div className="mt-6 flex justify-center items-center gap-4 text-muted-foreground">
          {author && (
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={getImageUrl(author.imageId)} alt={author.name} data-ai-hint={getImageHint(author.imageId)} />
                <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{post.author}</span>
            </div>
          )}
          <span className="mx-2">|</span>
          <time dateTime={post.date}>{format(new Date(post.date), 'MMMM d, yyyy')}</time>
        </div>
      </div>

      <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden my-8 shadow-lg">
        <Image
          src={getImageUrl(post.imageId)}
          alt={post.title}
          fill
          className="object-cover"
          data-ai-hint={getImageHint(post.imageId)}
        />
      </div>

      <div className="prose prose-lg max-w-none mx-auto text-foreground/80">
        <p className="lead">{post.summary}</p>
        <p>{post.content}</p>
      </div>
    </article>
  );
}
