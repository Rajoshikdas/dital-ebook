import Image from 'next/image';
import Link from 'next/link';
import type { Book } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === book.coverUrlId);

  return (
    <Link href={`/book/${book.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative w-full">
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
        <CardFooter className="pt-4">
          <CardTitle className="font-headline text-lg leading-tight group-hover:text-primary">
            {book.title}
          </CardTitle>
        </CardFooter>
      </Card>
    </Link>
  );
}
