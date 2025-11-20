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

// Single-file React component for the homepage of an aesthetic digital eBook library
// - Uses TailwindCSS classes for styling
// - Uses framer-motion for subtle animations
// - Assumes shadcn/ui components exist at the paths above (swap for your UI lib if needed)
// - Replace placeholder cover URLs with real images when integrating

const SAMPLE_BOOKS = [
  {
    id: 'b1',
    title: 'The Atlas of Modern Fiction',
    author: 'A. Writer',
    cover:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=800&auto=format&fit=crop',
    category: 'Fiction',
    progress: 0.35,
  },
  {
    id: 'b2',
    title: 'Design Systems Handbook',
    author: 'S. Designer',
    cover:
      'https://images.unsplash.com/photo-1526318472351-c75fcf070a3f?q=80&w=800&auto=format&fit=crop',
    category: 'Design',
    progress: 0.1,
  },
  {
    id: 'b3',
    title: 'Intro to Quantum Thinking',
    author: 'Dr. Q.',
    cover:
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop',
    category: 'Science',
    progress: 0.62,
  },
  {
    id: 'b4',
    title: 'Culinary Notes',
    author: 'Chef L.',
    cover:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop',
    category: 'Lifestyle',
    progress: 0,
  },
  // add more sample items as needed
];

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
    () => ['All', 'Fiction', 'Design', 'Science', 'Lifestyle'],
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-6 md:p-10 dark:from-slate-900 dark:to-background">
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              My Aesthetic Library
            </h1>
            <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
              Browse, upload and read PDFs with a calm, library-like experience.
            </p>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="md:col-span-2 flex items-center gap-3">
            <div className="flex items-center bg-white dark:bg-card rounded-2xl shadow-sm p-2 w-full">
              <Search className="w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search by title, author or keyword"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border-0 focus:ring-0 ml-3 bg-transparent"
              />
              <button
                onClick={() => setQuery('')}
                className="ml-auto text-sm text-slate-400 hover:text-slate-600 px-3"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-end">
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">Category</span>
              <Select
                onValueChange={(v) => setCategory(v)}
                defaultValue={category}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All" />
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

            <div className="flex items-center gap-2">
              <button
                onClick={() => setView('grid')}
                aria-label="grid view"
                className={`p-2 rounded-lg ${
                  view === 'grid'
                    ? 'bg-slate-100 dark:bg-slate-800'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('list')}
                aria-label="list view"
                className={`p-2 rounded-lg ${
                  view === 'list'
                    ? 'bg-slate-100 dark:bg-slate-800'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800'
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
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Featured</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {SAMPLE_BOOKS.slice(0, 4).map((b) => (
              <motion.div
                whileHover={{ y: -6 }}
                key={b.id}
                className="rounded-2xl overflow-hidden shadow-md bg-white dark:bg-card"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={b.cover}
                    alt={b.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/80 dark:bg-black/70 backdrop-blur-md rounded-full px-3 py-1 text-sm font-medium">
                    {b.category}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-lg">{b.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">by {b.author}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <Button size="sm">Read</Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <Bookmark className="w-4 h-4" /> Save
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Library Grid / List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Your Library</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 dark:text-slate-400">Sort</span>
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
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {results.map((b) => (
                <Card key={b.id} className="rounded-2xl overflow-hidden">
                  <CardContent className="p-2">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="rounded-lg overflow-hidden bg-white dark:bg-card"
                    >
                      <div className="relative h-40 w-full">
                        <Image
                          src={b.cover}
                          alt={b.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-3">
                        <h3 className="text-sm font-semibold truncate">
                          {b.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {b.author}
                        </p>

                        <div className="mt-3">
                          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                            <div
                              style={{
                                width: `${Math.round(b.progress * 100)}%`,
                              }}
                              className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500"
                            />
                          </div>
                          <div className="mt-1 text-xs text-slate-400">
                            {Math.round(b.progress * 100)}% read
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((b) => (
                <motion.div
                  key={b.id}
                  whileHover={{ x: 6 }}
                  className="bg-white dark:bg-card rounded-2xl p-4 shadow-sm flex items-center gap-4"
                >
                  <div className="relative w-20 h-28 shrink-0">
                    <Image
                      src={b.cover}
                      alt={b.title}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{b.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {b.author} • {b.category}
                    </p>
                    <div className="mt-3 w-48">
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                          style={{
                            width: `${Math.round(b.progress * 100)}%`,
                          }}
                          className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <Button size="sm">Continue</Button>
                    <Button variant="ghost" size="sm">
                      Details
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Empty state when no results */}
        {results.length === 0 && (
          <div className="mt-12 text-center text-slate-500 dark:text-slate-400">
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

      <footer className="max-w-7xl mx-auto mt-12 text-center text-sm text-slate-400">
        © {currentDate} eBook Haven — built with care.
      </footer>
    </div>
  );
}
