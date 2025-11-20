import { BookCard } from '@/components/book-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { books } from '@/lib/data';

export default function LibraryPage() {
  const recentlyRead = books.filter((b) => b.progress > 0 && b.progress < 100).sort((a, b) => b.progress - a.progress);
  const completed = books.filter((b) => b.progress === 100);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">My Library</h1>
        <p className="text-muted-foreground mt-2">
          Your personal collection of digital books.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4">Recently Read</h2>
        {recentlyRead.length > 0 ? (
          <Carousel opts={{ align: 'start', dragFree: true }}>
            <CarouselContent className="-ml-4">
              {recentlyRead.map((book) => (
                <CarouselItem key={book.id} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                  <BookCard book={book} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
          </Carousel>
        ) : (
          <p className="text-muted-foreground">You haven't started reading any books yet.</p>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4">Completed Books</h2>
         {completed.length > 0 ? (
          <Carousel opts={{ align: 'start', dragFree: true }}>
            <CarouselContent className="-ml-4">
              {completed.map((book) => (
                <CarouselItem key={book.id} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                  <BookCard book={book} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
          </Carousel>
        ) : (
          <p className="text-muted-foreground">No completed books yet. Finish one to see it here!</p>
        )}
      </section>
    </div>
  );
}
