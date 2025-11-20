import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { books } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Heart, BookOpen } from 'lucide-react';

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = books.find((b) => b.id === params.id);
  if (!book) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === book.coverUrlId);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-[2/3] relative w-full">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={`Cover of ${book.title}`}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2 space-y-6">
          <div>
            <Badge variant="secondary">{book.category}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold mt-2">
              {book.title}
            </h1>
            <p className="text-xl text-muted-foreground mt-2">by {book.author}</p>
          </div>
          <p className="text-lg leading-relaxed">{book.description}</p>
          
          {book.progress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium">Reading Progress</span>
                <span className="text-muted-foreground">{book.progress}%</span>
              </div>
              <Progress value={book.progress} aria-label={`${book.progress}% read`} />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="flex-1">
              <Link href={`/read/${book.id}`}>
                <BookOpen className="mr-2 h-5 w-5" />
                {book.progress > 0 ? 'Continue Reading' : 'Start Reading'}
              </Link>
            </Button>
            <Button size="lg" variant={book.isFavorite ? 'default' : 'outline'} className="flex-1">
              <Heart className={`mr-2 h-5 w-5 ${book.isFavorite ? 'fill-current' : ''}`} />
              {book.isFavorite ? 'Favorited' : 'Add to Favorites'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
