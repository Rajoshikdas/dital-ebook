import { BookCard } from '@/components/book-card';
import { books } from '@/lib/data';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  const favoriteBooks = books.filter((book) => book.isFavorite);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          Your Favorites
        </h1>
        <p className="text-muted-foreground mt-2">
          A collection of all the books you love.
        </p>
      </div>

      {favoriteBooks.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
          {favoriteBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-lg">
          <Heart className="w-16 h-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-semibold">No Favorites Yet</h2>
          <p className="mt-2 text-muted-foreground">
            Click the heart icon on a book to add it to your favorites.
          </p>
        </div>
      )}
    </div>
  );
}
