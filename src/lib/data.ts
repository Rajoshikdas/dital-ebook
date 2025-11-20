import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrlId: string;
  category: string;
  progress: number;
  isFavorite: boolean;
};

export type Category = {
  id: string;
  name: string;
};

export const categories: Category[] = [
  { id: 'fiction', name: 'Fiction' },
  { id: 'non-fiction', name: 'Non-Fiction' },
  { id: 'science-fiction', name: 'Science Fiction' },
  { id: 'fantasy', name: 'Fantasy' },
  { id: 'mystery', name: 'Mystery' },
  { id: 'biography', name: 'Biography' },
  { id: 'history', name: 'History' },
];

export const books: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'A novel about the American dream, decadence, and idealism. Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and Gatsby\'s obsession to reunite with his former love, Daisy Buchanan.',
    coverUrlId: 'book-cover-1',
    category: 'fiction',
    progress: 25,
    isFavorite: true,
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    description: 'A novel about the seriousness of the issues of rape and racial inequality. The story is told through the eyes of a child, Jean Louise "Scout" Finch, who lives with her older brother, Jem, and their widowed father, Atticus, a middle-aged lawyer.',
    coverUrlId: 'book-cover-2',
    category: 'fiction',
    progress: 80,
    isFavorite: false,
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    description: 'A dystopian social science fiction novel and cautionary tale. It is set in Airstrip One, a province of the superstate Oceania in a world of perpetual war, omnipresent government surveillance, and public manipulation.',
    coverUrlId: 'book-cover-3',
    category: 'science-fiction',
    progress: 10,
    isFavorite: true,
  },
  {
    id: '4',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    description: 'A book that surveys the history of humankind from the Stone Age up to the twenty-first century. The book is situated within a framework that intersects history with science.',
    coverUrlId: 'book-cover-4',
    category: 'non-fiction',
    progress: 0,
    isFavorite: false,
  },
  {
    id: '5',
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    description: 'A children\'s fantasy novel. Set in the fantasy world of Middle-earth, the book follows the quest of home-loving Bilbo Baggins, the titular hobbit, to win a share of the treasure guarded by Smaug the dragon.',
    coverUrlId: 'book-cover-5',
    category: 'fantasy',
    progress: 100,
    isFavorite: true,
  },
  {
    id: '6',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    description: 'A novel that details two days in the life of 16-year-old Holden Caulfield after he has been expelled from prep school. Confused and disillusioned, Holden searches for truth and rails against the "phoniness" of the adult world.',
    coverUrlId: 'book-cover-6',
    category: 'fiction',
    progress: 5,
    isFavorite: false,
  },
  {
    id: '7',
    title: 'Dune',
    author: 'Frank Herbert',
    description: 'A 1965 science fiction novel. It is set in the distant future amidst a feudal interstellar society in which various noble houses control planetary fiefs. It tells the story of young Paul Atreides, whose family accepts the stewardship of the planet Arrakis.',
    coverUrlId: 'book-cover-7',
    category: 'science-fiction',
    progress: 55,
    isFavorite: true,
  },
  {
    id: '8',
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    description: 'A 2003 mystery thriller novel. The novel explores an alternative religious history, whose central plot point is that the Merovingian kings of France were descended from the bloodline of Jesus Christ and Mary Magdalene.',
    coverUrlId: 'book-cover-8',
    category: 'mystery',
    progress: 0,
    isFavorite: false,
  },
  {
    id: '9',
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    description: 'The authorized biography of Steve Jobs. The book was written at the request of Jobs by Walter Isaacson, a former executive at CNN and TIME who has also written best-selling biographies of Benjamin Franklin and Albert Einstein.',
    coverUrlId: 'book-cover-9',
    category: 'biography',
    progress: 90,
    isFavorite: false,
  },
  {
    id: '10',
    title: 'A People\'s History of the United States',
    author: 'Howard Zinn',
    description: 'A 1980 non-fiction book by American historian and political scientist Howard Zinn. In the book, Zinn presented what he saw as a different side of history from the more traditional "fundamental nationalist glorification of country".',
    coverUrlId: 'book-cover-10',
    category: 'history',
    progress: 0,
    isFavorite: false,
  },
  {
    id: '11',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    description: 'A romantic novel of manners written by Jane Austen in 1813. The novel follows the character development of Elizabeth Bennet, the dynamic protagonist of the book who learns about the repercussions of hasty judgments and comes to appreciate the difference between superficial goodness and actual goodness.',
    coverUrlId: 'book-cover-11',
    category: 'fiction',
    progress: 42,
    isFavorite: false,
  },
  {
    id: '12',
    title: 'The Hitchhiker\'s Guide to the Galaxy',
    author: 'Douglas Adams',
    description: 'A comedy science fiction series created by Douglas Adams. Originally a 1978 radio comedy broadcast on BBC Radio 4, it was later adapted to other formats, including stage shows, novels, comic books, a 1981 TV series, a 1984 video game, and 2005 feature film.',
    coverUrlId: 'book-cover-12',
    category: 'science-fiction',
    progress: 100,
    isFavorite: true,
  }
];
