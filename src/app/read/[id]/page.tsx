'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { books } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Moon,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

// Mock content for the book
const bookContent = [
  {
    chapter: "Chapter 1: The Waking Dream",
    paragraphs: [
      "The city of Aethelburg was carved from white stone and ambition. Its towers pierced the clouds, and its bridges spun across canyons like threads of silk. For centuries, it had been the heart of an empire, but hearts can falter. Elara, a cartographer's apprentice, knew the city's lines and secrets better than anyone. She traced its veins on parchment, her charcoal whispers giving life to stone.",
      "One evening, as twilight painted the sky in hues of violet and gold, a strange tremor ran through the city. Not an earthquake, but something deeper, a hum that resonated in the bones. Elara felt it in her workshop, the ink in her pots quivering. The maps on her walls seemed to shift, their familiar coastlines blurring for a moment before snapping back into place.",
      "Driven by a curiosity that often got her into trouble, she followed the hum to the city's oldest district, the Silent Quarter. Here, buildings leaned against each other like tired old men, and the streets were a maze of forgotten alleys. The hum grew stronger, leading her to a dilapidated clock tower that had not chimed in a hundred years."
    ]
  },
  {
    chapter: "Chapter 2: The Silent Chime",
    paragraphs: [
      "Inside the clock tower, dust motes danced in the slivers of moonlight. The air was thick with the scent of ozone and something else, something ancient and electric. At the center of the room, a massive, inert mechanism of brass and crystal pulsed with a soft, internal light. This was the source of the hum. As Elara approached, symbols she had only seen in forbidden texts began to glow on its surface.",
      "She recognized them as the language of the Shapers, the mythical architects who were said to have built Aethelburg itself. Legend told that they didn't just build with stone, but with reality itself, weaving space and time into the city's foundation. The mechanism before her was no clock; it was a Shaper artifact, a loom for the fabric of the world.",
      "A single, empty pedestal stood before the device. It was shaped to hold something, a key. Elara's mind raced to a recurring dream she'd had since childhood—a dream of a silver key, shaped like a serpent eating its own tail. She reached into the pouch at her belt, her fingers closing around the very same object, a family heirloom she had always been told was just a curious trinket."
    ]
  },
  {
    chapter: "Chapter 3: The Discovery",
    paragraphs: [
        "Herein lies the mocked content of a book page. The text flows, creating an illusion of a real reading experience, designed to be easy on the eyes. The paragraphs are spaced to enhance readability, and the font is chosen for its clarity on digital screens.",
        "Imagine this space filled with tales of adventure, deep dives into scientific concepts, or the poignant life story of a historical figure. The layout is intentionally simple, removing all distractions to let the reader immerse themselves fully in the world of the book.",
        "This viewer is a testament to modern web design, where minimalism and functionality converge. Although this is a simulation, it provides a blueprint for a powerful and beautiful e-reading experience within the browser.",
        "The controls below will allow you to navigate pages, adjust the view to your comfort, and even switch to a dark theme for nighttime reading. This is more than just text on a screen; it's a digital haven for book lovers."
    ]
  }
];

export default function ReadPage() {
  const params = useParams();
  const book = books.find((b) => b.id === params.id);
  const [isDarkMode, setDarkMode] = useState(true);
  const [isFullScreen, setFullScreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = bookContent.length;

  if (!book) {
    notFound();
  }

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setFullScreen(false);
      }
    }
  };
  
  const currentPageContent = useMemo(() => {
    return bookContent[currentPage - 1];
  }, [currentPage]);

  return (
    <div className={cn('flex flex-col h-svh w-full', isDarkMode ? 'dark bg-background text-foreground' : 'bg-background text-foreground')}>
      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b px-4 md:px-6 shrink-0 z-10 bg-background/80 backdrop-blur-sm">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/book/${book.id}`}>
            <ArrowLeft className="h-5 w-5" />
            <span className="sr-only">Back to book details</span>
          </Link>
        </Button>
        <div className="text-center">
          <h1 className="font-headline text-lg font-semibold truncate">{book.title}</h1>
          <p className="text-sm text-muted-foreground">by {book.author}</p>
        </div>
         <div className="w-10"></div>
      </header>

      {/* Main Content (PDF viewer mock) */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div 
          className="mx-auto bg-card shadow-lg p-8 md:p-12 rounded-lg max-w-4xl"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', transition: 'transform 0.2s' }}
        >
          <h2 className="font-headline text-3xl mb-4 border-b pb-2">{currentPageContent.chapter}</h2>
          <div className="space-y-4 text-lg leading-relaxed text-card-foreground/80">
            {currentPageContent.paragraphs.map((p, index) => (
                <p key={index}>{p}</p>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Controls */}
      <footer className="flex h-16 items-center justify-between border-t px-4 md:px-6 shrink-0 z-10 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!isDarkMode)}>
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                <span className="sr-only">Toggle theme</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleFullScreen}>
                {isFullScreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                <span className="sr-only">Toggle fullscreen</span>
            </Button>
        </div>

        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>
                <ChevronLeft className="h-5 w-5" />
            </Button>
            <span className="text-sm font-medium tabular-nums">Page {currentPage} of {totalPages}</span>
            <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>
                <ChevronRight className="h-5 w-5" />
            </Button>
        </div>

        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setZoomLevel(z => Math.max(50, z - 10))}>
                <ZoomOut className="h-5 w-5" />
                <span className="sr-only">Zoom out</span>
            </Button>
            <span className="text-sm font-medium tabular-nums w-12 text-center">{zoomLevel}%</span>
            <Button variant="ghost" size="icon" onClick={() => setZoomLevel(z => Math.min(200, z + 10))}>
                <ZoomIn className="h-5 w-5" />
                <span className="sr-only">Zoom in</span>
            </Button>
        </div>
      </footer>
    </div>
  );
}
