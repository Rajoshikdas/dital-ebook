import { BookCard } from '@/components/book-card';
import { books } from '@/lib/data';

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          Discover Your Next Read
        </h1>
        <p className="text-muted-foreground mt-2">
          Explore our collection of digital books and find your next adventure.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
