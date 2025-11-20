'use client';

import { useState } from 'react';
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

export default function ReadPage() {
  const params = useParams();
  const book = books.find((b) => b.id === params.id);
  const [isDarkMode, setDarkMode] = useState(true);
  const [isFullScreen, setFullScreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [currentPage, setCurrentPage] = useState(42);
  const totalPages = 275;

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
          <h2 className="font-headline text-3xl mb-4 border-b pb-2">Chapter 3: The Discovery</h2>
          <div className="space-y-4 text-lg leading-relaxed text-card-foreground/80">
            <p>Herein lies the mocked content of a book page. The text flows, creating an illusion of a real reading experience, designed to be easy on the eyes. The paragraphs are spaced to enhance readability, and the font is chosen for its clarity on digital screens.</p>
            <p>Imagine this space filled with tales of adventure, deep dives into scientific concepts, or the poignant life story of a historical figure. The layout is intentionally simple, removing all distractions to let the reader immerse themselves fully in the world of the book.</p>
            <p>This viewer is a testament to modern web design, where minimalism and functionality converge. Although this is a simulation, it provides a blueprint for a powerful and beautiful e-reading experience within the browser.</p>
            <p>The controls below will allow you to navigate pages, adjust the view to your comfort, and even switch to a dark theme for nighttime reading. This is more than just text on a screen; it's a digital haven for book lovers.</p>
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
