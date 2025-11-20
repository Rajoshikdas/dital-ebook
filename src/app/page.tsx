'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Grid, List, Bookmark } from 'lucide-react';
import Link from 'next/link';
import { books as SAMPLE_BOOKS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LibraryHome() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('recent');
  const [currentDate, setCurrentDate] = useState('');
  
  React.useEffect(() => {
    setCurrentDate(new Date().getFullYear().toString());
  }, []);


  const categories = useMemo(
    () => ['All', 'Fiction', 'Design', 'Science', 'Lifestyle', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Biography', 'History'],
    []
  );

  // Filter + search + sort
  const results = useMemo(() => {
    let list = SAMPLE_BOOKS.slice();
    if (category !== 'All')
      list = list.filter((b) => b.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
      );
    }
    if (sort === 'progress') list.sort((a, b) => b.progress - a.progress);
    if (sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
    // default "recent" keeps original sample order
    return list;
  }, [query, category, sort]);

  return (
    <div className="min-h-screen bg-background p-6 md:p-10">
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold leading-tight">
              My Library
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Browse, upload and read books with a calm, library-like experience.
            </p>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="md:col-span-2 flex items-center gap-3">
            <div className="flex items-center bg-card border rounded-lg shadow-sm p-2 w-full">
              <Search className="w-5 h-5 text-muted-foreground ml-2" />
              <Input
                placeholder="Search by title, author or keyword"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border-0 focus:ring-0 ml-3 bg-transparent"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="ml-auto text-sm text-muted-foreground hover:text-foreground px-3"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 justify-end">
            <div className="hidden sm:flex items-center gap-2">
              <Select
                onValueChange={(v) => setCategory(v)}
                defaultValue={category}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
              <button
                onClick={() => setView('grid')}
                aria-label="grid view"
                className={`p-2 rounded-md ${
                  view === 'grid'
                    ? 'bg-background shadow-sm'
                    : 'text-muted-foreground hover:bg-background/50'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('list')}
                aria-label="list view"
                className={`p-2 rounded-md ${
                  view === 'list'
                    ? 'bg-background shadow-sm'
                    : 'text-muted-foreground hover:bg-background/50'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Featured row */}
        <section className="mb-12">
          <h2 className="text-xl font-headline font-semibold mb-4">Featured</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_BOOKS.slice(0, 4).map((b) => {
              const image = PlaceHolderImages.find(p => p.id === b.coverUrlId);
              return (
              <motion.div
                whileHover={{ y: -5 }}
                key={b.id}
                className="group"
              >
                <Link href={`/book/${b.id}`} className="block">
                  <Card className="rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-0">
                      <div className="relative aspect-[3/4] w-full">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={b.title}
                            fill
                            className="object-cover"
                          />
                        )}
                        <div className="absolute top-2 right-2 bg-background/80 dark:bg-black/70 backdrop-blur-md rounded-full p-2">
                          <Bookmark className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                       <div className="p-4">
                        <p className="text-xs text-muted-foreground">{b.category}</p>
                        <h3 className="font-semibold text-base mt-1 truncate">{b.title}</h3>
                        <p className="text-sm text-muted-foreground">by {b.author}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )})}
          </div>
        </section>

        {/* Library Grid / List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-headline font-semibold">Your Library</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Sort by</span>
              <Select onValueChange={(v) => setSort(v)} defaultValue={sort}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Recent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Recent</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="progress">Most read</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {results.map((b) => {
                const image = PlaceHolderImages.find(p => p.id === b.coverUrlId);
                return (
                 <Link href={`/book/${b.id}`} key={b.id} className="group">
                  <motion.div whileHover={{ y: -5 }}>
                      <Card className="rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-0">
                          <div className="relative aspect-[3/4] w-full">
                            {image && <Image
                              src={image.imageUrl}
                              alt={b.title}
                              fill
                              className="object-cover"
                            />}
                          </div>
                        </CardContent>
                      </Card>
                      <div className="pt-3">
                        <h3 className="text-sm font-semibold truncate group-hover:text-primary">
                          {b.title}
                        </h3>
                        <p className="text-xs text-muted-foreground truncate">
                          {b.author}
                        </p>

                        {b.progress > 0 && (
                          <div className="mt-2">
                              <div className="w-full bg-muted rounded-full h-1 overflow-hidden">
                                <div
                                  style={{
                                    width: `${b.progress}%`,
                                  }}
                                  className="h-1 rounded-full bg-primary"
                                />
                              </div>
                            </div>
                        )}
                      </div>
                    </motion.div>
                 </Link>
              )})}
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((b) => {
                const image = PlaceHolderImages.find(p => p.id === b.coverUrlId);
                return (
                  <Link href={`/book/${b.id}`} key={b.id}>
                    <motion.div
                      whileHover={{ backgroundColor: 'var(--color-accent)' }}
                      className="bg-card rounded-lg p-3 shadow-sm flex items-center gap-4 border"
                    >
                      <div className="relative w-16 h-24 shrink-0">
                        {image && <Image
                          src={image.imageUrl}
                          alt={b.title}
                          fill
                          className="object-cover rounded-md"
                        />}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-base font-semibold">{b.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {b.author}
                        </p>
                        {b.progress > 0 && (
                          <div className="mt-2 w-48">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs text-muted-foreground">{b.progress}% read</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                              <div
                                style={{
                                  width: `${b.progress}%`,
                                }}
                                className="h-1.5 rounded-full bg-primary"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/read/${b.id}`}>
                            {b.progress > 0 ? 'Continue' : 'Read'}
                          </Link>
                        </Button>
                      </div>
                    </motion.div>
                  </Link>
              )})}
            </div>
          )}
        </section>

        {/* Empty state when no results */}
        {results.length === 0 && (
          <div className="mt-12 text-center text-muted-foreground">
            <p className="text-lg">No books found</p>
            <p className="mt-2">
              Try adjusting your search or upload a new PDF to add to your
              library.
            </p>
            <div className="mt-4">
              <Button asChild>
                <Link href="/upload">Upload PDF</Link>
              </Button>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-7xl mx-auto mt-12 text-center text-sm text-muted-foreground">
        © {currentDate} eBook Haven — built with care.
      </footer>
    </div>
  );
}
