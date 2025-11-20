import Image from 'next/image';
import Link from 'next/link';
import type { Book } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === book.coverUrlId);

  return (
    <Link href={`/book/${book.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-[3/4] relative w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={`Cover of ${book.title}`}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
              />
            )}
          </div>
        </CardContent>
      </Card>
      <div className="pt-3">
        <h3 className="font-headline text-base leading-tight group-hover:text-primary truncate">
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground truncate">{book.author}</p>
      </div>
    </Link>
  );
}
